export interface ProjectData{
    id: number
    name: string
    url: string
    description: string
    image: string
}

export interface PhotoData{
    id: number
    category: string 
    description?: string
    image: string
    alt: string
}