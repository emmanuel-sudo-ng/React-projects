export interface APOD_RESULT {
  date: string
  post_id: number
  title: string
  permalink: string
  media_type: string
  explanation: string
  credit: string
  copyright: string
  alt: string
  url: string
  hdurl: string
  basic_html: string
  basic_html_url: string
}


export type IMAGES_LIBRARY_RESULT = IMAGE_LIBRARY[]



export interface IMAGE_LIBRARY {
href: string
data: IMAGE_DATA[]
links: LINK[]
}




export interface IMAGE_DATA {
  center: string
  date_created: string
  description: string
  keywords?: string[]
  media_type: string
  nasa_id: string
  title: string
  description_508?: string
  location?: string
  photographer?: string
  album?: string[]
  secondary_creator?: string
}

export interface LINK {
  href: string
  rel: string
  render?: string
  width?: number
  size?: number
  height?: number
}
export type MEDIA_TYPES= 
|'audio'|'video'|'image'


interface SensorStats {
  av: number
  mn: number
  mx: number
  ct: number
}

interface WindDirectionPoint {
  compass_degrees: number
  compass_point: string
  compass_right: number
  compass_up: number
  ct: number
}

interface SolData {
  AT?: SensorStats
  HWS?: SensorStats
  PRE?: SensorStats
  WD?: {
    most_common?: WindDirectionPoint
  }
  First_UTC: string
  Last_UTC: string
  Season: string
}

interface InsightResponse {
  sol_keys: string[]
  [sol: string]: SolData | string[] | unknown
}

export interface EPIC_IMAGE {
  identifier: string
  caption: string
  image: string
  version: string
  date: string
  centroid_coordinates: {
    lat: number
    lon: number
  }
  dscovr_j2000_position: {
    x: number
    y: number
    z: number
  }
  sun_j2000_position: {
    x: number
    y: number
    z: number
  }
}

export interface NEO_ASTEROID {
  id: string
  name: string
  nasa_jpl_url: string
  absolute_magnitude_h: number
  is_potentially_hazardous_asteroid: boolean
  estimated_diameter: {
    meters: {
      estimated_diameter_min: number
      estimated_diameter_max: number
    }
  }
  close_approach_data: Array<{
    close_approach_date: string
    close_approach_date_full: string
    relative_velocity: {
      kilometers_per_hour: string
    }
    miss_distance: {
      kilometers: string
      lunar: string
    }
  }>
}

export interface NEOWS_RESPONSE {
  element_count: number
  near_earth_objects: Record<string, NEO_ASTEROID[]>
}