<script setup>
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { Settings, Save, Lock, Bell, AlertTriangle, Trash2 } from 'lucide-vue-next'
import PasswordInput from '@/components/ui/PasswordInput.vue'
import ToastHost from '@/components/ui/ToastHost.vue'
import { useAuth } from '@/composables/useAuth'
import { useToast } from '@/composables/useToast'
import { useMeta } from '@/composables/useMeta'
import { api } from '@/lib/api'

useMeta({ title: 'Settings — Dashboard' })
const router = useRouter()
const { user, updateName, changePassword, deleteAccount } = useAuth()
const { notify } = useToast()

const nameForm = ref('')
const savingName = ref(false)
const notifyEnabled = ref(true)
watch(user, (u) => { if (u) { nameForm.value = u.name || ''; notifyEnabled.value = u.notifyEnabled !== false } }, { immediate: true })

async function saveName() {
  savingName.value = true
  try { await updateName(nameForm.value); notify('Profile updated.') }
  catch (e) { notify(e.message || 'Could not update.', 'info') }
  finally { savingName.value = false }
}

async function toggleNotify() {
  notifyEnabled.value = !notifyEnabled.value
  try { await api.authPatch('/users/me', { notifyEnabled: notifyEnabled.value }); notify(notifyEnabled.value ? 'Notifications enabled.' : 'Notifications disabled.') }
  catch { notifyEnabled.value = !notifyEnabled.value; notify('Could not update setting.', 'info') }
}

const pw = ref({ current: '', next: '', confirm: '' })
const pwError = ref('')
const savingPw = ref(false)
async function savePassword() {
  pwError.value = ''
  if (pw.value.next !== pw.value.confirm) { pwError.value = 'New passwords do not match.'; return }
  if (pw.value.next.length < 6) { pwError.value = 'New password must be at least 6 characters.'; return }
  savingPw.value = true
  const res = await changePassword(pw.value.current, pw.value.next)
  savingPw.value = false
  if (res.ok) { notify('Password changed.'); pw.value = { current: '', next: '', confirm: '' } }
  else pwError.value = res.error
}

const confirmDelete = ref(false)
const deletingAccount = ref(false)
async function doDeleteAccount() {
  deletingAccount.value = true
  const res = await deleteAccount()
  deletingAccount.value = false
  confirmDelete.value = false
  if (res.ok) { notify('Your account has been deleted.'); router.push('/') }
  else notify(res.error || 'Could not delete account.', 'info')
}
</script>

<template>
  <div>
    <div class="mb-6">
      <h1 class="flex items-center gap-2 font-display text-2xl font-extrabold text-ink-900 dark:text-white">
        <Settings class="h-6 w-6 text-brand-600" /> Settings
      </h1>
      <p class="mt-1 text-ink-500 dark:text-ink-400">Manage your profile and account.</p>
    </div>

    <div class="grid gap-6 lg:grid-cols-2">
      <!-- Profile -->
      <div class="card p-6">
        <h2 class="font-display text-lg font-bold text-ink-900 dark:text-white">Profile</h2>
        <div class="mt-4 space-y-4">
          <div>
            <label class="mb-1.5 block text-sm font-semibold text-ink-700 dark:text-ink-200">Full name</label>
            <input v-model="nameForm" type="text" class="input" placeholder="Your name" />
          </div>
          <div>
            <label class="mb-1.5 block text-sm font-semibold text-ink-700 dark:text-ink-200">Email</label>
            <input :value="user?.email" type="email" class="input opacity-60" disabled />
          </div>
          <button @click="saveName" class="btn btn-primary btn-md" :disabled="savingName"><Save class="h-4 w-4" /> {{ savingName ? 'Saving…' : 'Save changes' }}</button>

          <div class="mt-2 flex items-center justify-between rounded-xl border border-ink-100 p-3.5 dark:border-ink-800">
            <div class="flex items-center gap-3">
              <Bell class="h-5 w-5 text-ink-400" />
              <div><p class="text-sm font-semibold text-ink-800 dark:text-ink-100">Notifications</p><p class="text-xs text-ink-400">New books &amp; papers alerts.</p></div>
            </div>
            <button @click="toggleNotify" role="switch" :aria-checked="notifyEnabled" class="relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors" :class="notifyEnabled ? 'bg-brand-600' : 'bg-ink-300 dark:bg-ink-700'">
              <span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform" :class="notifyEnabled ? 'translate-x-6' : 'translate-x-1'" />
            </button>
          </div>
        </div>
      </div>

      <!-- Password -->
      <div class="card p-6">
        <h2 class="font-display text-lg font-bold text-ink-900 dark:text-white">Change password</h2>
        <div class="mt-4 space-y-4">
          <div><label class="mb-1.5 block text-sm font-semibold text-ink-700 dark:text-ink-200">Current password</label><PasswordInput v-model="pw.current" :with-icon="false" autocomplete="current-password" /></div>
          <div><label class="mb-1.5 block text-sm font-semibold text-ink-700 dark:text-ink-200">New password</label><PasswordInput v-model="pw.next" :with-icon="false" autocomplete="new-password" show-strength /></div>
          <div><label class="mb-1.5 block text-sm font-semibold text-ink-700 dark:text-ink-200">Confirm new password</label><PasswordInput v-model="pw.confirm" :with-icon="false" autocomplete="new-password" :invalid="!!pw.confirm && pw.confirm !== pw.next" /></div>
          <p v-if="pwError" class="text-sm font-medium text-red-500">{{ pwError }}</p>
          <button @click="savePassword" class="btn btn-primary btn-md" :disabled="savingPw"><Lock class="h-4 w-4" /> {{ savingPw ? 'Updating…' : 'Update password' }}</button>
        </div>
      </div>
    </div>

    <!-- Danger zone -->
    <div class="mt-6 card border-red-200 p-6 dark:border-red-900/50">
      <h2 class="flex items-center gap-2 font-display text-lg font-bold text-red-600 dark:text-red-400"><AlertTriangle class="h-5 w-5" /> Danger zone</h2>
      <p class="mt-2 text-sm text-ink-500 dark:text-ink-400">Permanently delete your account and all bookmarks. This cannot be undone.</p>
      <button @click="confirmDelete = true" class="btn btn-md mt-4 border border-red-200 bg-red-50 text-red-600 hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/30 dark:text-red-400"><Trash2 class="h-4 w-4" /> Delete my account</button>
    </div>

    <Transition name="route">
      <div v-if="confirmDelete" class="fixed inset-0 z-[80] flex items-center justify-center p-5">
        <div class="absolute inset-0 bg-ink-950/60 backdrop-blur-sm" @click="confirmDelete = false" />
        <div class="relative w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-soft dark:bg-ink-900">
          <span class="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-500 dark:bg-red-950/40"><AlertTriangle class="h-6 w-6" /></span>
          <h3 class="mt-4 font-display text-lg font-bold text-ink-900 dark:text-white">Delete your account?</h3>
          <p class="mt-2 text-sm text-ink-500 dark:text-ink-400">This permanently removes your account and bookmarks.</p>
          <div class="mt-6 flex gap-2">
            <button @click="confirmDelete = false" class="btn btn-ghost btn-md flex-1">Cancel</button>
            <button @click="doDeleteAccount" class="btn btn-md flex-1 bg-red-600 text-white hover:bg-red-700" :disabled="deletingAccount">{{ deletingAccount ? 'Deleting…' : 'Delete' }}</button>
          </div>
        </div>
      </div>
    </Transition>

    <ToastHost />
  </div>
</template>
