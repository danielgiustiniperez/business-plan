const publicPaths = ['/api/auth/login', '/api/auth/session']

export default defineEventHandler(async (event) => {
  const path = getRequestURL(event).pathname
  if (!path.startsWith('/api/') || publicPaths.includes(path)) return
  if (!(await isAuthenticated(event))) {
    throw createError({ statusCode: 401, statusMessage: 'Not signed in' })
  }
})
