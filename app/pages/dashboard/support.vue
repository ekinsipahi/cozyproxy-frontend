<script setup lang="ts">
import { API } from '~/config/api'

definePageMeta({ layout: 'dashboard', middleware: 'auth' })

const { t } = useI18n()
const api = useApi()

useSeoMeta({ title: () => `${t('support.title')} — ${t('brand')}` })

interface Msg { id: number; is_staff: boolean; body: string; created_at: string }
interface Ticket {
  id: string; subject: string; category: string; status: string
  created_at: string; updated_at: string; last_message: string
  message_count: number; messages?: Msg[]
}

// The server takes 20 calls an hour here, and counts reading like writing: list, thread and reply alike. Asked every minute,
// the page would use them up by itself, and then no reply goes out for the rest of the hour. So: seldom.
const { data: tickets, refresh, status: tkStatus } = useCachedData<Ticket[]>('tickets', () =>
  api.get<Ticket[]>(API.support.tickets), { poll: 600_000, keep: 300_000 },
)

// --- new ticket form ---
const showNew = ref(false)
const subject = ref('')
const category = ref('proxies')
const message = ref('')
const sending = ref(false)
const error = ref('')
// /dashboard/support?new=1 opens the form; ?new=feature opens it ready for a
// feature request (the dashboard home's help note links here)
const route = useRoute()
if (route.query.new) {
  showNew.value = true
  if (route.query.new === 'feature') {
    category.value = 'other'
    subject.value = t('helpNote.featureSubject')
  }
}

const categories = computed(() => [
  { value: 'proxies', label: t('support.catProxies') },
  { value: 'billing', label: t('support.catBilling') },
  { value: 'account', label: t('support.catAccount') },
  { value: 'other', label: t('support.catOther') },
])

async function createTicket() {
  error.value = ''
  if (!subject.value.trim() || !message.value.trim()) return
  sending.value = true
  try {
    const tk = await api.post<Ticket>(API.support.tickets, {
      subject: subject.value, category: category.value, message: message.value,
    })
    subject.value = ''; message.value = ''; showNew.value = false
    await refresh()
    openTicket(tk.id)
  } catch (e: any) {
    error.value = e?.data?.detail || 'Could not create the ticket.'
  } finally {
    sending.value = false
  }
}

// --- thread view ---
const active = ref<Ticket | null>(null)
const reply = ref('')
const replying = ref(false)
/** What did not work, said where it was tried: in the list or below the thread. */
const listError = ref('')
const threadError = ref('')
/** The ticket clicked last. An answer about another one comes too late, and a reply would land in the wrong thread. */
let wanted = ''

async function openTicket(id: string) {
  wanted = id
  listError.value = threadError.value = ''
  try {
    const tk = await api.get<Ticket>(API.support.ticket(id))
    if (wanted === id) active.value = tk
  } catch (e: any) {
    if (wanted !== id) return
    listError.value = e?.data?.detail || t('panel.notLoaded')
    wanted = active.value?.id || '' // the one before is still open, and goes on
  }
}
// An answer of the team stands in the open thread without a reload, as soon as the list knows of it.
watch(tickets, (list) => {
  const now = list?.find(tk => tk.id === active.value?.id)
  if (now && now.id === wanted && now.updated_at !== active.value?.updated_at && !replying.value) openTicket(now.id)
})
/** Return sends. While a Chinese or Japanese word is being put together, Return only takes the word. */
function onReturn(e: KeyboardEvent) {
  if (e.isComposing) return
  e.preventDefault()
  sendReply()
}
async function sendReply() {
  if (!reply.value.trim() || !active.value || replying.value) return
  threadError.value = ''
  replying.value = true
  const { id } = active.value, sent = reply.value
  try {
    const tk = await api.post<Ticket>(API.support.ticket(id), { message: sent })
    if (wanted === id) active.value = tk
    if (reply.value.startsWith(sent)) reply.value = reply.value.slice(sent.length).trimStart() // what was typed meanwhile stays
    refresh()
  } catch (e: any) {
    threadError.value = e?.data?.detail || t('builder.configSaveError')
  } finally {
    replying.value = false
  }
}
async function closeTicket() {
  if (!active.value) return
  threadError.value = ''
  const { id } = active.value
  try {
    const tk = await api.patch<Ticket>(API.support.ticket(id), { status: 'closed' })
    if (wanted === id) active.value = tk
    refresh()
  } catch (e: any) {
    threadError.value = e?.data?.detail || t('builder.configSaveError')
  }
}

function fmt(d: string) { return new Date(d).toLocaleString('en-US') }
const statusClass: Record<string, string> = {
  open: 'badge-brand',
  answered: 'badge-success',
  closed: 'badge',
}
</script>

<template>
  <div>
    <div class="flex flex-wrap items-center justify-between gap-3">
      <div>
        <h1 class="text-2xl font-bold text-fg">{{ t('support.title') }}</h1>
        <p class="mt-1 text-sm text-muted">{{ t('support.subtitle') }}</p>
      </div>
      <button class="btn-primary" @click="showNew = !showNew">＋ {{ t('support.newTicket') }}</button>
    </div>

    <!-- New ticket form -->
    <div v-if="showNew" class="card mt-6 max-w-2xl">
      <h2 class="font-bold text-fg">{{ t('support.newTicket') }}</h2>
      <div class="mt-4 space-y-3">
        <input v-model="subject" :placeholder="t('support.subjectPh')" maxlength="160" class="input" />
        <select v-model="category" class="input">
          <option v-for="c in categories" :key="c.value" :value="c.value">{{ c.label }}</option>
        </select>
        <textarea v-model="message" :placeholder="t('support.messagePh')" rows="5" class="input" />
        <p v-if="error" class="text-sm text-red-400">{{ error }}</p>
        <button :disabled="sending || !subject.trim() || !message.trim()" class="btn-primary disabled:opacity-60" @click="createTicket">
          {{ sending ? '…' : t('support.send') }}
        </button>
      </div>
    </div>

    <div class="mt-6 grid gap-6 lg:grid-cols-5">
      <!-- Ticket list -->
      <div class="lg:col-span-2">
        <p v-if="listError" class="mb-3 text-sm text-red-400" role="alert">{{ listError }}</p>
        <div v-if="tkStatus === 'pending' && !tickets" class="card"><Spinner /></div>
        <div v-else-if="!(tickets || []).length" class="card text-center">
          <div class="text-3xl">📮</div>
          <p class="mt-2 text-sm text-muted">{{ t('support.empty') }}</p>
        </div>
        <div v-else class="space-y-3">
          <button
            v-for="tk in tickets"
            :key="tk.id"
            class="card card-hover w-full text-left"
            :class="{ '!border-brand/50': active?.id === tk.id }"
            @click="openTicket(tk.id)"
          >
            <div class="flex items-center justify-between gap-2">
              <span class="truncate font-semibold text-fg">{{ tk.subject }}</span>
              <span :class="statusClass[tk.status] || 'badge'" class="shrink-0 !text-[10px] uppercase">{{ t(`support.status.${tk.status}`) }}</span>
            </div>
            <p class="mt-1 truncate text-xs text-muted">{{ tk.last_message }}</p>
            <p class="mt-1.5 text-[11px] text-muted/70">{{ fmt(tk.updated_at) }}</p>
          </button>
        </div>
      </div>

      <!-- Thread -->
      <div class="lg:col-span-3">
        <div v-if="!active" class="card flex h-full min-h-[240px] items-center justify-center text-sm text-muted">
          {{ t('support.pickTicket') }}
        </div>
        <div v-else class="card">
          <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
            <div>
              <h2 class="font-bold text-fg">{{ active.subject }}</h2>
              <p class="mt-0.5 text-xs text-muted">{{ t(`support.cat.${active.category}`) }} · {{ fmt(active.created_at) }}</p>
            </div>
            <button v-if="active.status !== 'closed'" class="btn-ghost !px-3 !py-1.5 !text-xs" @click="closeTicket">
              ✔ {{ t('support.close') }}
            </button>
          </div>

          <div class="mt-4 max-h-[420px] space-y-3 overflow-y-auto pr-1">
            <div
              v-for="m in active.messages || []"
              :key="m.id"
              class="max-w-[85%] rounded-2xl px-4 py-3 text-sm"
              :class="m.is_staff
                ? 'bg-brand/10 text-fg'
                : 'ml-auto bg-surface-2 text-fg'"
            >
              <div class="mb-1 text-[11px] font-semibold" :class="m.is_staff ? 'text-brand' : 'text-muted'">
                {{ m.is_staff ? t('support.staff') : t('support.you') }} · {{ fmt(m.created_at) }}
              </div>
              <p class="whitespace-pre-wrap leading-relaxed">{{ m.body }}</p>
            </div>
          </div>

          <div v-if="active.status !== 'closed'" class="mt-4 flex gap-2 border-t border-line pt-4">
            <textarea v-model="reply" :placeholder="t('support.replyPh')" rows="2" class="input flex-1" @keydown.enter.exact="onReturn" />
            <button :disabled="replying || !reply.trim()" class="btn-primary self-end disabled:opacity-60" @click="sendReply">➤</button>
          </div>
          <p v-else class="mt-4 border-t border-line pt-4 text-center text-xs text-muted">{{ t('support.closedNote') }}</p>
          <p v-if="threadError" class="mt-3 text-sm text-red-400" role="alert">{{ threadError }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
