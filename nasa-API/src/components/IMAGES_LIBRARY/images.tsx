import type { IMAGES_LIBRARY_RESULT } from "../../types.d"
import { AudioPlayer } from "./audio"
import { VideoPlayer } from "./video"
interface Props {
    images : IMAGES_LIBRARY_RESULT
}

export const Images = ({images} : Props) => {

    return(
             <ul className="media-grid">
      {images.map((item) => {
        const meta = item.data[0]
        const previewUrl = item.links?.find((link) => link.rel === 'preview')?.href

        return (
          <li className="media-card" key={meta?.nasa_id}>
            <p>{meta?.date_created?.slice(0, 10)}</p>
            <h3>{meta?.title}</h3>

            {meta?.media_type === 'image' && previewUrl && (
              <img
                src={previewUrl}
                alt={meta?.title}
                loading="lazy"
                decoding="async"
              />
            )}

            {meta?.media_type === 'video' && <VideoPlayer item={item} />}

            {meta?.media_type === 'audio' && <AudioPlayer item={item} />}
          </li>
        )
      })}
    </ul>
    )
}