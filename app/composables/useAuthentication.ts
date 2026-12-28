export function useAuthentication() {
  const isSignedIn = useState('is-signed-in', () => false)

  async function checkSession(): Promise<boolean> {
    if (isSignedIn.value) return true
    const result = await api.getSession()
    isSignedIn.value = result.ok && result.data.authenticated
    return isSignedIn.value
  }

  return { isSignedIn, checkSession }
}
