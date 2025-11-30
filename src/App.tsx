import { useEffect, useRef } from 'react'
import Lenis from 'lenis'
import { motion, useScroll, useTransform } from 'framer-motion'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { hero, about, skills, projects, contact, footer } from './content'
// Components
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ContactSection from './components/ContactSection'
import BackgroundMusic from './components/BackgroundMusic'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll()
  
  const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '50%'])
  const progressWidth = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const headerOpacity = useTransform(scrollYProgress, [0, 0.1], [0, 1])
  
  // Advanced background animations
  const gradientRotation = useTransform(scrollYProgress, [0, 1], [0, 360])
  const meshMove1 = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const meshMove2 = useTransform(scrollYProgress, [0, 1], ['100%', '0%'])

  useEffect(() => {
    // Initialize premium smooth scroll
    const lenis = new Lenis({
      duration: 1.6,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Fixed GSAP animations - no jumping
    const sections = gsap.utils.toArray('.executive-section')
