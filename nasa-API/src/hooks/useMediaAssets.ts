import { useEffect, useState } from 'react'
import { IMAGE_LIBRARY_URL } from '../constants'

export const useMediaAsset = (
  nasaId: string | undefined,
  ext: '.mp3' | '.mp4',
  shouldLoad = true
) => {
  const [assetUrl, setAssetUrl] = useState<string>('')
  const [isLoading, setIsLoading] = useState<boolean>(false)
  const [hasError, setHasError] = useState<boolean>(false)

  useEffect(() => {
    if (!shouldLoad || !nasaId) return

    const controller = new AbortController()
    setIsLoading(true)
    setHasError(false)
    setAssetUrl('')

    const assetEndpoint = `${IMAGE_LIBRARY_URL}/asset/${encodeURIComponent(nasaId)}`

    fetch(assetEndpoint, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        return res.json()
      })
      .then((res) => {
        const assets: string[] = (res.collection?.items ?? []).map(
          (asset: { href: string }) => asset.href
        )

        const match =
          ext === '.mp4'
            ? assets.find((url) => url.endsWith('~medium.mp4')) ||
              assets.find((url) => url.endsWith('~small.mp4')) ||
              assets.find((url) => url.endsWith('.mp4'))
            : assets.find((url) => url.endsWith('.mp3'))

        if (match) {
          setAssetUrl(match.replace('http://', 'https://'))
        } else {
          setHasError(true)
        }
        setIsLoading(false)
      })
      .catch((err) => {
        if (err.name === 'AbortError') return
        console.error(`Error obteniendo el archivo ${ext}:`, err)
        setHasError(true)
        setIsLoading(false)
      })

    return () => controller.abort()
  }, [nasaId, ext, shouldLoad])

  return { assetUrl, isLoading, hasError }
}