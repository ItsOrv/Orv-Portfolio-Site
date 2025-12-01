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
    
    sections.forEach((section: any, index: number) => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 90%',
          end: 'bottom 10%',
          toggleActions: 'play none none reverse',
          once: false, // Allow re-triggering
        }
      })

      // Smooth entrance animation without jumping
      gsap.set(section, { 
        opacity: 0, 
        y: 50,
        scale: 0.98,
      })

      tl.to(section, { 
        opacity: 1, 
        y: 0, 
        scale: 1,
        duration: 1,
        ease: 'power2.out',
        delay: index * 0.1 // Stagger effect
      })
    })

    // Smooth navigation scrolling
    const navLinks = document.querySelectorAll('a[href^="#"]')
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault()
        const targetId = (e.target as HTMLAnchorElement).getAttribute('href')?.slice(1)
        if (targetId) {
          const target = document.getElementById(targetId)
          if (target) {
            lenis.scrollTo(target, {
              offset: -100, // Account for header
              duration: 2,
            })
          }
        }
      })
    })

    return () => {
      lenis.destroy()
