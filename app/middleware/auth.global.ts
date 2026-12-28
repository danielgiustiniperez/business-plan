export default defineNuxtRouteMiddleware(async (to) => {
  const { checkSession } = useAuthentication()
  const signedIn = await checkSession()

  if (!signedIn && to.path !== '/login') {
    return navigateTo({ path: '/login', query: { redirect: to.fullPath } })
  }
  if (signedIn && to.path === '/login') {
    return navigateTo('/')
  }
})
