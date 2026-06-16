export interface Project {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  liveUrl?: string
  githubUrl?: string
}

export interface Skill {
  name: string
  level: number // 0-100
  category: 'frontend' | 'backend' | 'tools' | 'design'
  icon?: string
}

export interface SocialLink {
  name: string
  url: string
  icon: string
}

export interface NavLink {
  label: string
  href: string
}

export interface Testimonial {
  id: number
  name: string
  role: string
  avatar: string
  content: string
}

export interface Experience {
  id: number
  company: string
  role: string
  period: string
  description: string
  technologies: string[]
}