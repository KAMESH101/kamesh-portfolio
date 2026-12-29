import { useState } from 'react'
import type { Shot } from '../data/projects'

interface Props {
  shot: Shot
  mobile?: boolean
  square?: boolean
  eager?: boolean
  sizes?: string
  className?: string
}

export function Screenshot({ shot, mobile = false, square = false, eager = false, sizes = '(min-width: 768px) 50vw, 100vw', className = '' }: Props) {
  const [failed, setFailed] = useState(false)
  const [small, large] = square ? [320, 576] : mobile ? [400, 780] : [720, 1440]
  const [width, height] = square ? [576, 576] : mobile ? [780, 1688] : [1440, 900]
  const src = (w: number) => `/projects/${shot.file}-${w}.webp`

  if (failed)
    return (
      <div role="img" aria-label={shot.alt} style={{ aspectRatio: `${width}/${height}` }}
        className={`grid place-items-center bg-card p-6 text-center text-sm text-soft ${className}`}>
        This image couldn’t be loaded.
      </div>
    )
  return (
    <img
      src={src(small)}
      srcSet={`${src(small)} ${small}w, ${src(large)} ${large}w`}
      sizes={sizes}
      width={width}
      height={height}
      alt={shot.alt}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
      decoding="async"
      onError={() => setFailed(true)}
      className={`bg-card ${className}`}
    />
  )
}
