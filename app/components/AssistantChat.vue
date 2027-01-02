<script setup lang="ts">
/**
 * AssistantChat — floating in-dashboard AI agent (bottom-right).
 *
 * Talks to /api/assistant/. The AI answers grounded in real product facts +
 * the user's own live data; important intents escalate to a human operator who
 * can take over (owner_joined → the widget shows "team" replies and badges them).
 *
 * Polling: OPEN → every 5s (live AI/operator replies, no sound — the user is looking).
 * CLOSED → a light 60s+jitter loop, ONLY for users who have a conversation, that rings
 * the sparkle when a new reply lands (even on a backgrounded tab). Sending is optimistic.
 */
import { API } from '~/config/api'

interface ChatMessage { role: 'user' | 'assistant' | 'owner'; content: string; created_at?: string }
interface ChatConv { id: string | null; status: string; owner_joined: boolean; messages: ChatMessage[]; unread: number }

const { t } = useI18n()
const api = useApi()
const { play: playBling } = useChime('sparkle')  // new AI/operator reply = sparkle bling

const open = ref(false)
const anim = ref(false)
const messages = ref<ChatMessage[]>([])
const conv = ref<ChatConv | null>(null)
const input = ref('')
const loading = ref(false)
const unread = ref(0)
const scrollEl = ref<HTMLElement | null>(null)
const atBottom = ref(true) // is the thread scrolled to the newest message?

let loaded = false
let timer: ReturnType<typeof setTimeout> | null = null       // fast loop, only while OPEN
let closedTimer: ReturnType<typeof setTimeout> | null = null // light loop, only while CLOSED
let lastNotified = 0 // highest unread we've already RUNG for (separate from the badge)
let gone = false     // the panel was left: an answer that comes now starts no loop again
let turn = 0         // counts the messages sent: what was asked before one of them comes too late to show
let lost = ''        // the message that did not go out, and the bubble that says why: it stays until the next one is sent
let failed: ChatMessage | null = null
const inputEl = ref<HTMLTextAreaElement | null>(null)
const CLOSED_INTERVAL = 60000 // 60s base — deliberately slow; we are NOT going to sit on
                              // the server asking "are you there?" every few seconds.

function scrollBottom(smooth = false) {
  nextTick(() => {
    requestAnimationFrame(() => {
      const el = scrollEl.value
      if (!el) return
      el.scrollTo({ top: el.scrollHeight, behavior: smooth ? 'smooth' : 'auto' })
      atBottom.value = true
    })
  })
}
// Track whether the user is parked at the newest message, so incoming replies never
// yank them away while they're reading history (we show a "↓ new" jump button instead).
function onScroll() {
  const el = scrollEl.value
  if (el) atBottom.value = el.scrollHeight - el.scrollTop - el.clientHeight < 60
}
function jumpBottom() { scrollBottom(true) }

// Composer auto-grows with its content (up to a cap), then scrolls internally.
function autoGrow() {
  const el = inputEl.value
  if (!el) return
  el.style.height = 'auto'
  el.style.height = Math.min(el.scrollHeight, 120) + 'px'
}
// Enter sends; Shift+Enter inserts a newline.
function onInputKey(e: KeyboardEvent) {
  // while a Chinese or Japanese word is being put together, Return only takes the word
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send() }
}

// XSS-safe rich formatter: escape HTML, then **bold**, __underline__, and links.
// Bold/underline run BEFORE linkify so an inserted <a> can't be split by markup.
// Quotes are escaped too: a link goes inside href="…", and an unescaped quote in
// the text would end that attribute and let the rest of the message add its own.
function format(text: string): string {
  let s = (text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
  s = s.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')  // **bold**
  s = s.replace(/__(.+?)__/g, '<u>$1</u>')                // __underline__
  // http(s) URLs → links; trailing sentence punctuation stays outside the link.
  // A link ends at whitespace, at markup, and at an (escaped) quote or bracket.
  s = s.replace(/(https?:\/\/(?:(?!&quot;|&#39;|&lt;|&gt;)[^\s<])+)/g, (m) => {
    let url = m, tail = ''
    const punc = url.match(/[.,!?;:)\]]+$/)
    if (punc) { tail = punc[0]; url = url.slice(0, -tail.length) }
    return `<a href="${url}" target="_blank" rel="noopener noreferrer nofollow">${url}</a>${tail}`
  })
  return s
}

// --- timestamps: "when / how each message arrived" ---
function fmtTime(iso?: string): string {
  if (!iso) return ''
  try { return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) } catch { return '' }
}
function sameDay(a?: string, b?: string): boolean {
  if (!a || !b) return false
  return new Date(a).toDateString() === new Date(b).toDateString()
}
function fmtDay(iso?: string): string {
  if (!iso) return ''
  const d = new Date(iso), now = new Date()
  if (d.toDateString() === now.toDateString()) return t('assistant.today')
  if (d.toDateString() === new Date(now.getTime() - 86400000).toDateString()) return t('assistant.yesterday')
  try { return d.toLocaleDateString([], { day: 'numeric', month: 'short' }) } catch { return '' }
}
// A date chip appears above the first message of each new day.
function showDaySep(i: number): boolean {
  const m = messages.value[i]
  if (!m?.created_at) return false
  const prev = messages.value[i - 1]
  return i === 0 || !prev?.created_at || !sameDay(m.created_at, prev.created_at)
}
function bubbleClass(role: string): string {
  if (role === 'user') return 'rounded-[14px_14px_4px_14px] bg-brand text-on-brand'
  if (role === 'owner') return 'rounded-[14px_14px_14px_4px] border border-accent/30 bg-accent/10 text-fg'
  return 'rounded-[14px_14px_14px_4px] border border-line bg-surface-2 text-fg'
}

// Schedule the next poll ONLY while the widget is open AND the tab is visible.
// A closed widget or a backgrounded tab polls nothing — this is what stops the
// endless /api/assistant/ requests (and the 429s) when someone leaves the app open.
function scheduleNext() {
  if (timer) { clearTimeout(timer); timer = null }
  if (gone || !open.value) return
  if (import.meta.client && document.visibilityState !== 'visible') return
  timer = setTimeout(poll, 5000)
}

/** The thread as the server has it. Not if it was asked for (`then`) before the last message: the reply would go away again. */
function show(list: ChatMessage[], then: number) {
  if (then !== turn || loading.value) return
  // it did arrive, only its answer got lost on the way
  if (failed && list.filter(m => m.role === 'user').pop()?.content === lost) {
    failed = null
    if (input.value === lost) input.value = ''
  }
  messages.value = failed ? [...list, failed] : list
}

async function poll() {
  const then = turn
  try {
    const r = await api.get<ChatConv>(API.assistant.chat + '?seen=1')
    conv.value = r
    unread.value = r.unread || 0
    if (r.messages) {
      // "Something new arrived": compare the newest message, not just the count.
      // The server sends only the newest part of a long thread, so the count
      // stops changing once a conversation is longer than that window.
      const newest = (list: ChatConv['messages']) => {
        const m = list && list.length ? list[list.length - 1] : null
        return m ? `${(m as any).created_at || ''}|${m.role}|${m.content}` : ''
      }
      const grew = r.messages.length !== messages.value.length
        || newest(r.messages) !== newest(messages.value)
      show(r.messages, then)
      // Only follow new replies if already at the bottom — never yank a user who
      // scrolled up to read history (the "↓ new" button lets them jump back).
      if (grew && atBottom.value) scrollBottom(true)
    }
  } catch {
    // silent — a poll failure shouldn't disrupt the dashboard
  }
  scheduleNext()
}

// Closed-state alert. While the widget is CLOSED we poll lightly and ring the sparkle
// when a NEW message has arrived (unread went up) — even on a backgrounded tab, since
// audio keeps playing once the context was unlocked by an earlier gesture. We never
// ring while the widget is OPEN: the user is already looking at the thread.
async function checkClosed(sound = true) {
  try {
    const r = await api.get<ChatConv>(API.assistant.chat) // no ?seen → don't clear unread
    conv.value = r
    const u = r.unread || 0
    unread.value = u
    if (!sound) { lastNotified = u; return } // baseline sync on load — no alert
    if (u > lastNotified) {
      playBling()
      // Only "consume" the alert once we're sure it was audible (tab visible). If the
      // tab is hidden the sound may be blocked/suspended, so we DON'T advance the
      // marker — the alert re-fires (and is finally heard) the moment the user returns.
      const visible = typeof document === 'undefined' || document.visibilityState === 'visible'
      if (visible) lastNotified = u
    }
  } catch { /* silent — a badge check must never disrupt the dashboard */ }
}

// The light closed-state loop. Three things keep it off the server's back:
//   1) it only runs for users who ACTUALLY have a conversation (no chat = no polling —
//      an operator reply can't arrive on a conversation that doesn't exist), so most
//      visitors poll zero times;
//   2) a slow 60s base interval with random jitter, so tabs never sync into a herd;
//   3) it's the only loop while CLOSED (open uses the fast loop), and browsers throttle
//      background timers on their own.
// It's deliberately kept alive on hidden tabs so a reply that lands while the user is
// on another tab still rings.
function scheduleBadge() {
  if (closedTimer) { clearTimeout(closedTimer); closedTimer = null }
  if (gone || open.value) return  // open → the fast loop handles it, no alerting
  if (!conv.value?.id) return     // no conversation yet → nothing can arrive → don't poll
  const delay = CLOSED_INTERVAL + Math.floor(Math.random() * 15000) // 60–75s, jittered
  closedTimer = setTimeout(async () => { await checkClosed(true); scheduleBadge() }, delay)
}

async function toggle() {
  open.value = true
  anim.value = false
  requestAnimationFrame(() => { anim.value = true })
  const then = turn
  if (!loaded) {
    loaded = true
    try {
      const r = await api.get<ChatConv>(API.assistant.chat + '?seen=1')
      conv.value = r
      show(r.messages || [], then)
      unread.value = 0
    } catch { /* ignore */ }
  } else {
    unread.value = 0
    try {
      const r = await api.get<ChatConv>(API.assistant.chat + '?seen=1')
      if (r.messages) show(r.messages, then)
    } catch { /* ignore */ }
  }
  lastNotified = 0 // opening clears unread → reset the alert marker
  scrollBottom()
  // The open watcher starts the 5s poll loop; the initial GET above already
  // loaded the conversation, so we don't fire an extra poll here.
}

async function send() {
  const text = (input.value || '').trim()
  if (!text || loading.value) return
  messages.value.push({ role: 'user', content: text, created_at: new Date().toISOString() }) // optimistic
  input.value = ''
  failed = null
  nextTick(autoGrow) // shrink the composer back after sending
  loading.value = true
  scrollBottom()
  try {
    const r = await api.post<ChatConv>(API.assistant.chat, { message: text })
    conv.value = r
    if (r && r.messages) messages.value = r.messages // server truth (no sound: widget is open)
  } catch {
    failed = { role: 'assistant', content: t('assistant.connError') }
    messages.value.push(failed)
    input.value = lost = text // back in the box: the next look at the server takes it out of the thread
    nextTick(autoGrow)
  } finally {
    loading.value = false
    turn++
    scrollBottom()
  }
}

// Swap loops as the widget opens/closes (the ✕ sets open=false).
watch(open, (isOpen) => {
  if (isOpen) {
    if (closedTimer) { clearTimeout(closedTimer); closedTimer = null } // stop closed alerts
    scheduleNext()                                                     // fast live loop
  } else {
    if (timer) { clearTimeout(timer); timer = null }
    scheduleBadge()                                                    // resume closed alerts
  }
})

function onVisibility() {
  if (document.visibilityState !== 'visible') {
    if (timer) { clearTimeout(timer); timer = null } // pause the fast OPEN loop only;
    // the closed loop keeps running so a backgrounded tab still rings.
  } else if (open.value) {
    scheduleNext()      // resume the fast loop when the tab comes back
  } else {
    onFocus()
  }
}
// Catch up on return, then keep the loop alive. The browser reports a return twice (visible, focus), and some people
// change tabs all day: one question for all of it, at most every 15 s.
let looked = 0
function onFocus() {
  if (open.value || Date.now() - looked < 15_000) return
  looked = Date.now()
  checkClosed(true).then(scheduleBadge)
}

onMounted(() => {
  document.addEventListener('visibilitychange', onVisibility)
  window.addEventListener('focus', onFocus)
  // Baseline badge on load (NO sound for pre-existing unread), THEN start the loop —
  // chained so conv.id is known before scheduleBadge decides whether to poll at all.
  checkClosed(false).then(scheduleBadge)
})
onBeforeUnmount(() => {
  gone = true
  if (timer) { clearTimeout(timer); timer = null }
  if (closedTimer) { clearTimeout(closedTimer); closedTimer = null }
  document.removeEventListener('visibilitychange', onVisibility)
  window.removeEventListener('focus', onFocus)
})
</script>

<template>
  <!-- right to left the sidebar stands on the right from lg on, and "Log out" would lie under the button -->
  <div class="fixed bottom-5 right-5 z-[9999] lg:rtl:left-5 lg:rtl:right-auto">
    <!-- Panel -->
    <div
      v-if="open"
      class="mb-3 flex origin-bottom-right flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-2xl transition-all duration-200"
      :class="anim ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-3 scale-95'"
      :style="{ width: 'min(370px, calc(100vw - 32px))', height: 'min(540px, calc(100vh - 120px))' }"
    >
      <!-- Header -->
      <div class="flex items-center gap-2.5 border-b border-line bg-surface-2 px-4 py-3">
        <span class="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand/10 ring-1 ring-brand/25">
          <LogoMark :size="22" alt="CozyProxy" />
        </span>
        <div class="flex-1">
          <div class="text-sm font-bold leading-none text-fg">{{ t('assistant.title') }}</div>
          <div class="mt-1 text-[11px] font-medium">
            <span v-if="conv && conv.owner_joined" class="text-emerald-400">🟢 {{ t('assistant.human') }}</span>
            <span v-else class="text-brand">⚡ {{ t('assistant.aiOnline') }}</span>
          </div>
        </div>
        <button class="text-lg leading-none text-muted transition hover:text-fg" @click="open = false">✕</button>
      </div>

      <!-- Messages -->
      <div class="relative min-h-0 flex-1">
        <div ref="scrollEl" class="chat-scroll absolute inset-0 flex flex-col gap-1 overflow-y-auto px-3.5 py-4" @scroll="onScroll">
          <div v-if="!messages.length" class="m-auto max-w-[240px] px-3 text-center">
            <div class="mb-2 text-3xl">👋</div>
            <p class="text-sm leading-relaxed text-muted">{{ t('assistant.greeting') }}</p>
          </div>

          <template v-for="(m, i) in messages" :key="i">
            <!-- date chip when the day changes -->
            <div v-if="showDaySep(i)" class="my-1.5 flex justify-center">
              <span class="rounded-full bg-surface-2 px-2.5 py-0.5 text-[10px] font-semibold text-muted">{{ fmtDay(m.created_at) }}</span>
            </div>
            <div class="flex min-w-0 max-w-[86%] flex-col gap-0.5" :class="m.role === 'user' ? 'items-end self-end' : 'items-start self-start'">
              <span v-if="m.role === 'owner'" class="px-1 text-[10px] font-bold text-accent">👤 {{ t('assistant.team') }}</span>
              <div
                class="msg-bubble max-w-full whitespace-pre-wrap px-3 py-2 text-[13px] leading-relaxed shadow-sm [overflow-wrap:anywhere]"
                :class="bubbleClass(m.role)"
                v-html="format(m.content)"
              />
              <span v-if="fmtTime(m.created_at)" class="px-1 text-[10px] tabular-nums text-muted">{{ fmtTime(m.created_at) }}</span>
            </div>
          </template>

          <!-- typing indicator -->
          <div v-if="loading" class="flex items-center gap-1 self-start rounded-[14px_14px_14px_4px] border border-line bg-surface-2 px-3 py-3 text-muted">
            <span class="typing-dot" /><span class="typing-dot" /><span class="typing-dot" />
          </div>
        </div>

        <!-- jump to newest (only when scrolled up) -->
        <Transition name="jump">
          <button
            v-if="!atBottom && messages.length"
            class="absolute bottom-3 right-3 flex h-8 items-center gap-1 rounded-full border border-line bg-surface px-3 text-xs font-semibold text-fg shadow-lg transition hover:border-brand/60"
            @click="jumpBottom"
          >↓ {{ t('assistant.newBelow') }}</button>
        </Transition>
      </div>

      <!-- Input -->
      <div class="flex items-end gap-2 border-t border-line bg-surface-2 px-3 py-2.5">
        <textarea
          ref="inputEl"
          v-model="input"
          :disabled="loading"
          :placeholder="t('assistant.placeholder')"
          rows="1"
          maxlength="2000"
          class="chat-scroll max-h-[120px] min-h-[40px] flex-1 resize-none rounded-lg border border-line bg-surface px-3 py-2 text-[13px] leading-relaxed text-fg outline-none focus:border-brand/60"
          @keydown="onInputKey"
          @input="autoGrow"
        />
        <button
          :disabled="loading || !input.trim()"
          class="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand text-base font-bold text-on-brand transition hover:bg-brand-dark disabled:opacity-40"
          :aria-label="t('assistant.title')"
          @click="send"
        >➤</button>
      </div>
    </div>

    <!-- Floating button + unread badge -->
    <div v-show="!open" class="relative ml-auto w-14" :class="unread > 0 ? 'chat-attn' : ''">
      <button
        class="block h-14 w-14 rounded-full bg-brand text-2xl text-on-brand shadow-glow transition hover:scale-105"
        :aria-label="t('assistant.title')"
        @click="toggle"
      >💬</button>
      <span
        v-if="unread > 0"
        class="absolute -right-1 -top-1 flex h-5 min-w-[20px] items-center justify-center rounded-full border-2 border-bg bg-rose-500 px-1 text-[11px] font-bold text-white"
      >{{ unread }}</span>
    </div>
  </div>
</template>

<style scoped>
/* Slim, theme-agnostic scrollbar — the default chunky one looked bad in the widget. */
.chat-scroll { scrollbar-width: thin; scrollbar-color: rgba(128, 128, 128, 0.35) transparent; }
.chat-scroll::-webkit-scrollbar { width: 6px; height: 6px; }
.chat-scroll::-webkit-scrollbar-track { background: transparent; }
.chat-scroll::-webkit-scrollbar-thumb { background: rgba(128, 128, 128, 0.35); border-radius: 999px; }
.chat-scroll::-webkit-scrollbar-thumb:hover { background: rgba(128, 128, 128, 0.55); }

/* Links inside message bubbles (rendered via v-html → scoped styles need :deep).
   Colour is inherited from the bubble text, so it reads correctly on the brand
   (user) bubble AND the surface (AI/team) bubble, in both light and dark themes. */
.msg-bubble :deep(a) { text-decoration: underline; text-underline-offset: 2px; font-weight: 500; overflow-wrap: anywhere; }
.msg-bubble :deep(a):hover { opacity: 0.82; }

/* Animated "typing…" dots */
.typing-dot { display: inline-block; width: 6px; height: 6px; border-radius: 50%; background: currentColor; opacity: 0.4; animation: td 1.2s infinite ease-in-out; }
.typing-dot:nth-child(2) { animation-delay: 0.15s; }
.typing-dot:nth-child(3) { animation-delay: 0.3s; }
@keyframes td { 0%, 60%, 100% { transform: translateY(0); opacity: 0.35; } 30% { transform: translateY(-4px); opacity: 0.9; } }

/* "↓ new" jump button transition */
.jump-enter-active, .jump-leave-active { transition: opacity 0.2s, transform 0.2s; }
.jump-enter-from, .jump-leave-to { opacity: 0; transform: translateY(6px); }

/* Gentle pulse on the launcher while there's an unread reply */
.chat-attn { animation: attn 1.6s ease-in-out infinite; }
@keyframes attn { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-3px); } }

@media (prefers-reduced-motion: reduce) {
  .typing-dot, .chat-attn { animation: none; }
  .jump-enter-active, .jump-leave-active { transition: opacity 0.2s; }
  .jump-enter-from, .jump-leave-to { transform: none; }
}
</style>
