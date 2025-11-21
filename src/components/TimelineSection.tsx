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
      <motion.div
        style={{ y, opacity }}
        className="text-center mb-16"
      >
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-neon-green mb-4"
        >
          Career Timeline
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-terminal-fg text-lg"
        >
          My journey through technology and innovation
        </motion.p>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 2 }}
          className="absolute top-1/2 left-0 right-0 h-1 bg-terminal-fg transform -translate-y-1/2"
          style={{ transformOrigin: 'left' }}
        />

        {/* Timeline Items */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                className="absolute top-1/2 left-1/2 w-4 h-4 bg-neon-green rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
