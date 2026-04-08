export interface AttachedFile {
  name: string
  url: string
}

export interface Message {
  id: string
  title: string
  speaker: string
  date: string
  youtubeUrl?: string
  files: AttachedFile[]
}

export interface Series {
  id: string
  title: string
  description: string
  thumbnail: string
  messageCount: number
  messages: Message[]
}
