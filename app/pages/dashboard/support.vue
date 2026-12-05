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

const { data: tickets, refresh, status: tkStatus } = useCachedData<Ticket[]>('tickets', () =>
  api.get<Ticket[]>(API.support.tickets).catch(() => [] as Ticket[]),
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

async function openTicket(id: string) {
  active.value = await api.get<Ticket>(API.support.ticket(id))
}
async function sendReply() {
  if (!reply.value.trim() || !active.value) return
  replying.value = true
  try {
    active.value = await api.post<Ticket>(API.support.ticket(active.value.id), { message: reply.value })
    reply.value = ''
    refresh()
  } finally {
    replying.value = false
  }
}
async function closeTicket() {
  if (!active.value) return
  active.value = await api.patch<Ticket>(API.support.ticket(active.value.id), { status: 'closed' })
  refresh()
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

    <!-- Reassurance strip -->
    <div class="mt-4 flex flex-wrap gap-2 text-xs">
      <span class="badge-success">⏱ {{ t('support.sla') }}</span>
      <span class="badge-brand inline-flex items-center gap-1"><TelegramIcon class="h-3.5 w-3.5 text-[#229ED9]" /> <a href="https://t.me/sterrtech" target="_blank" rel="noopener" class="hover:underline">{{ t('support.telegramAlt') }}</a></span>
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
        <button :disabled="sending" class="btn-primary disabled:opacity-60" @click="createTicket">
          {{ sending ? '…' : t('support.send') }}
        </button>
      </div>
    </div>

    <div class="mt-6 grid gap-6 lg:grid-cols-5">
      <!-- Ticket list -->
      <div class="lg:col-span-2">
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
            <textarea v-model="reply" :placeholder="t('support.replyPh')" rows="2" class="input flex-1" @keydown.enter.exact.prevent="sendReply" />
            <button :disabled="replying || !reply.trim()" class="btn-primary self-end disabled:opacity-60" @click="sendReply">➤</button>
          </div>
          <p v-else class="mt-4 border-t border-line pt-4 text-center text-xs text-muted">{{ t('support.closedNote') }}</p>
        </div>
      </div>
    </div>
  </div>
</template>
