import { Link } from '@tanstack/react-router'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import {
  Home,
  Menu,
  X,
  BookOpen,
  History,
  Star,
  MessageSquare,
  Globe,
  Heart,
} from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [potatoSpin, setPotatoSpin] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
      // Make potato spin based on scroll
      setPotatoSpin(window.scrollY / 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    {
      href: '#manifesto',
      icon: BookOpen,
      label: 'Manifesto',
      description: 'The sacred truth',
    },
    {
      href: '#history',
      icon: History,
      label: 'History',
      description: '10,000 years of glory',
    },
    {
      href: '#creed',
      icon: Heart,
      label: 'The Creed',
      description: 'Our holy oath',
    },
    {
      href: '#varieties',
      icon: Star,
      label: 'Varieties',
      description: '4,000+ excellences',
    },
    {
      href: '#world',
      icon: Globe,
      label: 'World',
      description: 'Global domination',
    },
    {
      href: '#testimonials',
      icon: MessageSquare,
      label: 'Praise',
      description: 'Words of wisdom',
    },
  ]

  return (
    <>
      {/* Skip link for accessibility */}
      <a href="#main" className="skip-link">
        Skip to main content
      </a>

      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', bounce: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ${
          scrolled ? 'py-2' : 'py-4'
        }`}
        style={{
          background: scrolled
            ? 'linear-gradient(180deg, rgba(13, 7, 5, 0.98) 0%, rgba(26, 15, 5, 0.95) 100%)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '2px solid rgba(212, 168, 73, 0.3)' : 'none',
          boxShadow: scrolled ? '0 10px 40px rgba(0, 0, 0, 0.5)' : 'none',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-4 group">
            <motion.div
              style={{ rotate: potatoSpin }}
              whileHover={{
                scale: 1.2,
                rotate: potatoSpin + 360,
              }}
              transition={{ type: 'spring', bounce: 0.5 }}
              className="relative"
            >
              <span
                className="text-5xl block"
                style={{
                  filter: scrolled
                    ? 'drop-shadow(0 0 15px rgba(212, 168, 73, 0.6))'
                    : 'drop-shadow(0 0 30px rgba(255, 215, 0, 0.8))',
                }}
              >
                🥔
              </span>
              {/* Orbiting mini potato */}
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                className="absolute text-lg"
                style={{ top: '-5px', right: '-5px' }}
              >
                <span
                  style={{ display: 'block', transform: 'translateX(15px)' }}
                >
                  🥔
                </span>
              </motion.span>
            </motion.div>

            <div className="hidden sm:block">
              <motion.div
                className="font-display text-2xl text-[#D4A849] tracking-wider"
                whileHover={{ textShadow: '0 0 20px rgba(212, 168, 73, 0.8)' }}
              >
                THE POTATO
              </motion.div>
              <div className="font-heading text-[10px] text-[#8B6914] tracking-[0.4em]">
                HUMBLE • MIGHTY • ETERNAL
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item, index) => (
              <motion.a
                key={item.label}
                href={item.href}
                className="px-4 py-2 font-heading text-sm text-[#F5DEB3] tracking-wider hover:text-[#D4A849] transition-colors relative group"
                whileHover={{ y: -3 }}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                {item.label.toUpperCase()}
                <motion.span
                  className="absolute bottom-0 left-1/2 w-0 h-0.5 bg-[#D4A849] group-hover:w-full group-hover:left-0 transition-all duration-300"
                  layoutId={`nav-underline-${item.label}`}
                />
                {/* Hover tooltip */}
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-xs text-[#8B6914] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {item.description}
                </span>
              </motion.a>
            ))}
          </nav>

          {/* CTA Button (Desktop) */}
          <motion.a
            href="#pledge"
            className="hidden lg:flex items-center gap-2 px-6 py-3 font-heading text-sm tracking-wider rounded-sm relative overflow-hidden group"
            style={{
              background:
                'linear-gradient(135deg, #FFD700 0%, #D4A849 50%, #8B6914 100%)',
              color: '#2A1A0A',
              boxShadow: '0 4px 0 #654321, 0 8px 20px rgba(0, 0, 0, 0.3)',
            }}
            whileHover={{
              y: -4,
              boxShadow: '0 8px 0 #654321, 0 16px 30px rgba(212, 168, 73, 0.4)',
            }}
            whileTap={{ y: 2, boxShadow: '0 2px 0 #654321' }}
          >
            <span className="relative z-10 font-bold">JOIN THE CULT</span>
            <motion.span
              animate={{ rotate: [0, 20, -20, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="relative z-10 text-xl"
            >
              🥔
            </motion.span>
            {/* Shine effect */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.5 }}
            />
          </motion.a>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(true)}
            className="lg:hidden p-3 text-[#D4A849] hover:text-[#FFD700] rounded-lg transition-colors relative"
            aria-label="Open menu"
            whileTap={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            style={{
              background: 'rgba(61, 41, 20, 0.5)',
              border: '2px solid rgba(212, 168, 73, 0.3)',
            }}
          >
            <Menu size={28} />
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-1 -right-1 text-lg"
            >
              🥔
            </motion.span>
          </motion.button>
        </div>

        {/* Progress bar that fills as you scroll */}
        <motion.div
          className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-[#8B6914] via-[#FFD700] to-[#8B6914]"
          style={{
            width: `${Math.min((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100, 100)}%`,
            opacity: scrolled ? 1 : 0,
          }}
        />
      </motion.header>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[10000] lg:hidden"
              style={{
                background: 'rgba(0, 0, 0, 0.8)',
                backdropFilter: 'blur(10px)',
              }}
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
              className="fixed top-0 right-0 h-full w-80 max-w-[90vw] z-[10001] lg:hidden overflow-hidden"
              style={{
                background: 'linear-gradient(180deg, #1A0F05 0%, #0D0705 100%)',
                borderLeft: '4px solid #D4A849',
                boxShadow: '-20px 0 60px rgba(0, 0, 0, 0.8)',
              }}
            >
              {/* Header */}
              <div
                className="flex items-center justify-between p-5"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(212, 168, 73, 0.1) 0%, transparent 100%)',
                  borderBottom: '2px solid rgba(212, 168, 73, 0.3)',
                }}
              >
                <div className="flex items-center gap-3">
                  <motion.span
                    animate={{ rotate: [0, 10, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-4xl"
                  >
                    🥔
                  </motion.span>
                  <span className="font-display text-2xl text-[#D4A849]">
                    NAVIGATE
                  </span>
                </div>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-[#D4A849] hover:text-[#FFD700] hover:bg-[#3D2914] rounded-lg transition-colors"
                  aria-label="Close menu"
                  whileTap={{ scale: 0.9, rotate: 90 }}
                >
                  <X size={28} />
                </motion.button>
              </div>

              {/* Nav Items */}
              <nav
                className="p-4 space-y-2 overflow-y-auto"
                style={{ maxHeight: 'calc(100vh - 200px)' }}
              >
                <motion.a
                  href="/"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center gap-4 p-4 rounded-xl transition-all group"
                  style={{
                    background:
                      'linear-gradient(135deg, rgba(212, 168, 73, 0.2) 0%, rgba(139, 105, 20, 0.1) 100%)',
                    border: '2px solid rgba(212, 168, 73, 0.3)',
                  }}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 5, borderColor: 'rgba(212, 168, 73, 0.6)' }}
                >
                  <div className="w-12 h-12 rounded-xl bg-[#D4A849] flex items-center justify-center text-[#2A1A0A]">
                    <Home size={24} />
                  </div>
                  <div>
                    <div className="font-heading text-lg text-[#D4A849] tracking-wide">
                      HOME
                    </div>
                    <div className="font-body text-xs text-[#8B6914]">
                      Return to glory
                    </div>
                  </div>
                </motion.a>

                {navItems.map((item, index) => (
                  <motion.a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-[#3D2914]/50 transition-all group"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: (index + 1) * 0.08 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#3D2914] flex items-center justify-center text-[#D4A849] group-hover:bg-[#D4A849] group-hover:text-[#2A1A0A] transition-colors">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <div className="font-heading text-lg text-[#F5DEB3] tracking-wide group-hover:text-[#D4A849] transition-colors">
                        {item.label.toUpperCase()}
                      </div>
                      <div className="font-body text-xs text-[#8B6914]">
                        {item.description}
                      </div>
                    </div>
                  </motion.a>
                ))}
              </nav>

              {/* Footer CTA */}
              <div
                className="absolute bottom-0 left-0 right-0 p-5"
                style={{
                  background:
                    'linear-gradient(180deg, transparent 0%, rgba(61, 41, 20, 0.8) 100%)',
                  borderTop: '2px solid rgba(212, 168, 73, 0.2)',
                }}
              >
                <motion.a
                  href="#pledge"
                  onClick={() => setIsOpen(false)}
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 font-heading tracking-wider rounded-xl"
                  style={{
                    background:
                      'linear-gradient(135deg, #FFD700 0%, #D4A849 100%)',
                    color: '#2A1A0A',
                    boxShadow: '0 4px 0 #654321, 0 8px 20px rgba(0, 0, 0, 0.3)',
                  }}
                  whileHover={{ y: -2 }}
                  whileTap={{ y: 2 }}
                >
                  <span className="font-bold">PLEDGE ALLEGIANCE</span>
                  <motion.span
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 0.5, repeat: Infinity }}
                    className="text-2xl"
                  >
                    🥔
                  </motion.span>
                </motion.a>

                <p className="text-center text-xs text-[#5C4033] mt-4 font-accent italic">
                  "The potato rises with those who believe."
                </p>
              </div>

              {/* Decorative background potato */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[20rem] opacity-[0.03] pointer-events-none select-none -z-10">
                🥔
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
