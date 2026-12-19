import { useMediaAsset } from '../../hooks/useMediaAssets'
import { type IMAGE_LIBRARY } from '../../types.d'
import { useState } from 'react'

interface Props {
  item: IMAGE_LIBRARY
}

export const VideoPlayer = ({ item }: Props) => {

  const [shouldLoad, setShouldLoad] = useState(false)

  const info = item.data[0]
  const posterUrl = item.links?.find((link) => link.rel === 'preview')?.href

  const { assetUrl: videoUrl, isLoading, hasError } = useMediaAsset(
    info?.nasa_id,
    '.mp4',
    shouldLoad
  )

  
  if (videoUrl) {
    return (
      <video src={videoUrl} poster={posterUrl} controls autoPlay width={320}>
        Tu navegador no soporta la reproducción de video.
      </video>
    )
  }

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      {posterUrl && <img src={posterUrl} alt={info?.title} width={320} />}
      <button
        type="button"
        onClick={()=> setShouldLoad(true)}
        disabled={isLoading}
        style={{ display: 'block', marginTop: '0.5rem' }}
      >
        {isLoading ? 'Cargando video...' : hasError ? 'No disponible' : '▶ Reproducir video'}
      </button>
    </div>
  )
}