export type ProjectItem = {
  id: string
  title: string
  category: string
  image: string
}

export const projects: ProjectItem[] = [
  {
    id: '01',
    title: 'Nebula Platform',
    category: 'Web Development',
    image: '/images/projects/project-1.webp'
  },
  {
    id: '02',
    title: 'Aura Brand System',
    category: 'Branding & UI/UX',
    image: '/images/projects/project-2.webp'
  },
  {
    id: '03',
    title: 'XR Motion Experience',
    category: '3D & Motion',
    image: '/images/projects/project-3.webp'
  }
]
