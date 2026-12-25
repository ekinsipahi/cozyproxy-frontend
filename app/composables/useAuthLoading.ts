/**
 * Global "signing you in / preparing your dashboard" overlay state. Auth pages
 * call start() the moment the user commits (login/register/Google), and the
 * dashboard layout calls stop() once it has mounted — so the branded overlay
 * covers the whole gap between the click and the dashboard being ready.
 */
export function useAuthLoading() {
  const state = useState('pal-auth-loading', () => ({ active: false, text: '' }))
  const start = (text = '') => { state.value = { active: true, text } }
  const stop = () => { state.value = { active: false, text: '' } }
  return { state, start, stop }
}
