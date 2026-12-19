import { type IMAGE_LIBRARY } from '../../types.d'
import { useMediaAsset } from '../../hooks/useMediaAssets'

interface Props {
  item: IMAGE_LIBRARY
}

export const AudioPlayer = ({ item }: Props) => {


  
  
  const info = item.data[0]
  const posterUrl = item.links?.find((link) => link.rel === 'preview')?.href
 
const { assetUrl: audioUrl, isLoading, hasError } = useMediaAsset(
    info?.nasa_id,
    '.mp3'
  )

  if (hasError) {
    return posterUrl ? (
      <img src={posterUrl} alt={info?.title} width={320} />
    ) : (
      <p>No se pudo cargar el audio.</p>
    )
  }

  if (isLoading || !audioUrl) {
    return posterUrl ? (
      <img src={posterUrl} alt={info?.title} width={320} />
    ) : (
      <p>Cargando audio...</p>
    )
  }

  return (
    <audio src={audioUrl} controls preload="metadata">
      Tu navegador no soporta la reproducción del audio.
    </audio>
  )
}