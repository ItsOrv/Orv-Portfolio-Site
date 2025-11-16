import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTypeSound, TypeSoundPreload } from './TypeSound'
import { Terminal, X } from 'lucide-react'

const COMMANDS: Record<string, string> = {
  help: 'Available commands: help, cd skills, open projects, whoami, sudo rm -rf /',
  'cd skills': 'Switched to skills directory. Listing skills...\n- Python\n- React\n- Linux\n- AI/ML',
  'open projects': 'Opening projects...\n- telegram-shop-bot\n- ai-news-engine\n- p2p-torrent-site',
  whoami: 'orv (privileged user)',
}

const TerminalPlayground = () => {
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<string[]>(['Type `help` to see available commands.'])
  const [input, setInput] = useState('')
  const [easterEgg, setEasterEgg] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const typeSound = useTypeSound()

  const handleCommand = (cmd: string) => {
    if (cmd.trim() === 'sudo rm -rf /') {
      setEasterEgg(true)
      setLines((prev) => [...prev, `$ ${cmd}`, '💥 System meltdown initiated! 💥', 'Just kidding 😄', ''])
      return
    }
    const output = COMMANDS[cmd.trim()] ?? 'Command not found. Type `help`.'
    setLines((prev) => [...prev, `$ ${cmd}`, output])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim()) return
    handleCommand(input)
    setInput('')
    typeSound()
  }

  return (
    <>
      <TypeSoundPreload />
      <div className="fixed bottom-4 left-4 z-50">
        {!open && (
          <button
            onClick={() => setOpen(true)}
            className="p-2 rounded-full bg-black bg-opacity-70 border border-neon-green hover:bg-neon-green hover:text-black transition-colors shadow-lg"
            aria-label="Open Terminal Playground"
          >
            <Terminal className="w-5 h-5" />
          </button>
        )}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 40 }}
              className="w-80 bg-terminal-bg border border-terminal-fg rounded-lg shadow-lg p-4 relative"
            >
