import { ref } from 'vue'
import type { Project, Skill, SocialLink, NavLink, Testimonial, Experience } from '@/types'

export function usePortfolioData() {
  const navLinks = ref<NavLink[]>([
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' }
  ])

  const socialLinks = ref<SocialLink[]>([
    {
      name: 'GitHub',
      url: 'https://github.com',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>`
    },
    {
      name: 'LinkedIn',
      url: 'https://linkedin.com',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>`
    },
    {
      name: 'Twitter',
      url: 'https://twitter.com',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>`
    },
    {
      name: 'Email',
      url: 'mailto:hello@example.com',
      icon: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`
    }
  ])

  const skills = ref<Skill[]>([
    { name: 'Vue.js', level: 95, category: 'frontend' },
    { name: 'React', level: 90, category: 'frontend' },
    { name: 'TypeScript', level: 92, category: 'frontend' },
    { name: 'JavaScript', level: 95, category: 'frontend' },
    { name: 'Tailwind CSS', level: 90, category: 'frontend' },
    { name: 'HTML/CSS', level: 95, category: 'frontend' },
    { name: 'Node.js', level: 85, category: 'backend' },
    { name: 'Python', level: 80, category: 'backend' },
    { name: 'PostgreSQL', level: 75, category: 'backend' },
    { name: 'Git', level: 90, category: 'tools' },
    { name: 'Docker', level: 75, category: 'tools' },
    { name: 'Laravel', level: 80, category: 'backend' }
  ])

  const projects = ref<Project[]>([
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with real-time inventory management, payment integration, and an admin dashboard.',
      image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop',
      tags: ['Vue.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative project management tool with real-time updates, drag-drop kanban boards, and team analytics.',
      image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop',
      tags: ['React', 'TypeScript', 'Firebase', 'Tailwind'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 3,
      title: 'AI Content Generator',
      description: 'An AI-powered content creation platform that generates blog posts, social media content, and marketing copy.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop',
      tags: ['React', 'Python', 'OpenAI', 'FastAPI'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 4,
      title: 'Real-time Chat App',
      description: 'A messaging platform with real-time communication, file sharing, and end-to-end encryption.',
      image: 'https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=600&h=400&fit=crop',
      tags: ['Vue.js', 'Socket.io', 'Node.js', 'MongoDB'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 5,
      title: 'Analytics Dashboard',
      description: 'A comprehensive analytics dashboard with interactive charts, data export, and custom reporting.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      tags: ['React', 'D3.js', 'TypeScript', 'Express'],
      liveUrl: '#',
      githubUrl: '#'
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with Vue.js and Tailwind CSS.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop',
      tags: ['Vue.js', 'Tailwind CSS', 'TypeScript'],
      liveUrl: '#',
      githubUrl: '#'
    }
  ])

  const experiences = ref<Experience[]>([
    {
      id: 1,
      company: 'Tech Corp',
      role: 'Senior Frontend Developer',
      period: '2022 - Present',
      description: 'Leading frontend development for multiple products, mentoring junior developers, and establishing coding standards.',
      technologies: ['Vue.js', 'TypeScript', 'Tailwind CSS', 'GraphQL']
    },
    {
      id: 2,
      company: 'StartupXYZ',
      role: 'Full Stack Developer',
      period: '2020 - 2022',
      description: 'Built and maintained the core product from scratch, handling both frontend and backend responsibilities.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'Docker']
    },
    {
      id: 3,
      company: 'Web Agency',
      role: 'Junior Developer',
      period: '2018 - 2020',
      description: 'Developed responsive websites and web applications for various clients across different industries.',
      technologies: ['JavaScript', 'React', 'PHP', 'MySQL']
    }
  ])

  const testimonials = ref<Testimonial[]>([
    {
      id: 1,
      name: 'Sarah Johnson',
      role: 'CEO, Tech Corp',
      avatar: 'https://i.pravatar.cc/150?img=1',
      content: 'An exceptional developer who consistently delivers high-quality work. Their attention to detail and problem-solving skills are outstanding.'
    },
    {
      id: 2,
      name: 'Michael Chen',
      role: 'Product Manager, StartupXYZ',
      avatar: 'https://i.pravatar.cc/150?img=3',
      content: 'One of the best developers I have worked with. They have a rare combination of technical expertise and creative thinking.'
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      role: 'Design Lead, Web Agency',
      avatar: 'https://i.pravatar.cc/150?img=5',
      content: 'Their ability to translate complex designs into pixel-perfect, performant code is truly impressive. A great team player.'
    }
  ])

  return {
    navLinks,
    socialLinks,
    skills,
    projects,
    experiences,
    testimonials
  }
}