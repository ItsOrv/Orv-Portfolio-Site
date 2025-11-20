import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const TimelineSection = () => {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  })

  const y = useTransform(scrollYProgress, [0, 1], [100, -100])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  const timeline = [
    {
      year: '2019',
      title: 'First Steps',
      description: 'Started learning Python and web development. Built first automation scripts.',
      category: 'Learning'
    },
    {
      year: '2020',
      title: 'Automation Discovery',
      description: 'Discovered the power of web automation. Built first Telegram bot.',
      category: 'Automation'
    },
    {
      year: '2021',
      title: 'AI Integration',
      description: 'Started exploring AI/ML. Integrated NLP into automation projects.',
      category: 'AI/ML'
    },
    {
      year: '2022',
      title: 'Full-Stack Development',
      description: 'Expanded to full-stack development. Built complete web applications.',
      category: 'Development'
    },
    {
      year: '2023',
      title: 'Cyber Research',
      description: 'Dived into cybersecurity research. Built security tools and scripts.',
      category: 'Security'
    },
    {
      year: '2024',
      title: 'Advanced Projects',
      description: 'Working on complex automation systems and AI-powered applications.',
      category: 'Innovation'
    }
  ]

  return (
    <div ref={containerRef} className="container mx-auto px-8 py-20">
