import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const GlitchTransition = () => {
  const [currentStep, setCurrentStep] = useState(0)
  const [isGlitching, setIsGlitching] = useState(false)

  const glitchMessages = [
    '> Accessing deeper layers...',
    '> Authentication bypassed ✅',
    '> Welcome, privileged user.',
    '> Loading enhanced interface...',
    '> System compromised...',
    '> Just kidding! 😄',
    '> Welcome to the real terminal.'
  ]

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep((prev) => {
        if (prev < glitchMessages.length - 1) {
          return prev + 1
        } else {
          clearInterval(timer)
          return prev
        }
      })
    }, 1500)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    // Trigger glitch effect periodically
    const glitchTimer = setInterval(() => {
      setIsGlitching(true)
      setTimeout(() => setIsGlitching(false), 200)
    }, 3000)

    return () => clearInterval(glitchTimer)
  }, [])

  return (
    <div className="w-full h-full flex items-center justify-center bg-terminal-bg">
      <div className="w-full max-w-4xl mx-auto px-8">
        <div className="bg-black bg-opacity-80 border border-terminal-fg p-8 rounded-lg">
          <AnimatePresence>
            {glitchMessages.slice(0, currentStep + 1).map((message, index) => (
              <motion.div
                key={index}
