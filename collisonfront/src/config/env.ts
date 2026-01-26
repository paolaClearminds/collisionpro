export const env = {
  API_URL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  AMT_API_URL: import.meta.env.VITE_AMT_API_URL || 'https://api.amt.gob.ec',
} as const

