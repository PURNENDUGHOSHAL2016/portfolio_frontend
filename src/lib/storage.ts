export const saveAuth = (data: unknown) => {
  localStorage.setItem(import.meta.env.AUTH_KEY, JSON.stringify(data))
}

export const getAuth = () => {
  const data = localStorage.getItem(import.meta.env.AUTH_KEY)

  if (!data) {
    return null
  }

  return JSON.parse(data)
}

export const clearAuth = () => {
  localStorage.removeItem(import.meta.env.AUTH_KEY)
}
