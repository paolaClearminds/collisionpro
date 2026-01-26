export const APP_CONFIG = {
  name: 'COLLISION PRO',
  description: 'Sistema de Gestión de Reparaciones',
  version: '1.0.0',
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedImageTypes: ['image/jpeg', 'image/png', 'image/webp'],
  allowedVideoTypes: ['video/mp4', 'video/webm'],
  maxImages: 15,
  maxVideos: 3,
  maxFilesPerOrder: 7,
} as const

