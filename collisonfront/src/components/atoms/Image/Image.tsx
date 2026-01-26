import { ImgHTMLAttributes, useState } from 'react'
import { cn } from '@/utils/cn'

export interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  fallback?: string
  lazy?: boolean
}

export const Image = ({
  src,
  alt,
  className,
  fallback = '/images/placeholder.png',
  lazy = true,
  ...props
}: ImageProps) => {
  const [imgSrc, setImgSrc] = useState(src || fallback)
  const [isLoading, setIsLoading] = useState(true)

  const handleError = () => {
    setImgSrc(fallback)
    setIsLoading(false)
  }

  const handleLoad = () => {
    setIsLoading(false)
  }

  return (
    <img
      src={imgSrc}
      alt={alt}
      loading={lazy ? 'lazy' : 'eager'}
      onError={handleError}
      onLoad={handleLoad}
      className={cn(
        'transition-opacity duration-300',
        isLoading && 'opacity-0',
        !isLoading && 'opacity-100',
        className
      )}
      {...props}
    />
  )
}

