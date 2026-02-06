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
} from 'lucide-react'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { to: '/', icon: Home, label: 'Home', description: 'Return to glory' },
    {
      to: '#history',
      icon: History,
      label: 'Sacred History',
      description: '10,000 years of triumph',
    },
    {
      to: '#creed',
      icon: BookOpen,
      label: 'The Creed',
      description: 'Our sacred oath',
    },
    {
      to: '#varieties',
      icon: Star,
      label: 'Varieties',
      description: '4,000+ excellences',
    },
    {
      to: '#testimonials',
      icon: MessageSquare,
      label: 'Testimonials',
      description: 'Words of the enlightened',
    },
  ]

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', bounce: 0.3 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-2 bg-[#1A0F05]/95 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)] border-b border-[#8B6914]/30'
            : 'py-4 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <motion.span
              className="text-4xl"
              whileHover={{ rotate: [0, -10, 10, -10, 0], scale: 1.1 }}
              transition={{ duration: 0.5 }}
            >
              🥔
            </motion.span>
            <div className="hidden sm:block">
              <div className="font-display text-xl text-[#D4A849] tracking-wider group-hover:text-[#F5DEB3] transition-colors">
                THE POTATO
              </div>
              <div className="font-heading text-[10px] text-[#8B6914] tracking-[0.3em]">
                HUMBLE • MIGHTY • ETERNAL
              </div>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.slice(0, 4).map((item) => (
              <motion.a
                key={item.label}
                href={item.to}
                className="px-4 py-2 font-heading text-sm text-[#F5DEB3] tracking-wider hover:text-[#D4A849] transition-colors relative group"
                whileHover={{ y: -2 }}
              >
                {item.label.toUpperCase()}
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#D4A849] group-hover:w-full transition-all duration-300" />
              </motion.a>
            ))}
          </nav>

          {/* CTA Button (Desktop) */}
          <motion.button
            className="hidden lg:flex items-center gap-2 px-5 py-2.5 bg-[#D4A849] text-[#2A1A0A] font-heading text-sm tracking-wider rounded-sm"
            whileHover={{
              scale: 1.05,
              boxShadow: '0 0 20px rgba(212, 168, 73, 0.5)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>JOIN US</span>
            <span>🥔</span>
          </motion.button>

          {/* Mobile Menu Button */}
          <motion.button
            onClick={() => setIsOpen(true)}
            className="lg:hidden p-2 text-[#D4A849] hover:text-[#F5DEB3] hover:bg-[#3D2914]/50 rounded-lg transition-colors"
            aria-label="Open menu"
            whileTap={{ scale: 0.95 }}
          >
            <Menu size={28} />
          </motion.button>
        </div>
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
              className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 lg:hidden"
            />

            {/* Sidebar */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
              className="fixed top-0 right-0 h-full w-80 max-w-[85vw] z-50 lg:hidden overflow-hidden"
              style={{
                background: 'linear-gradient(180deg, #2A1A0A 0%, #1A0F05 100%)',
                borderLeft: '2px solid #8B6914',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-[#3D2914]">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">🥔</span>
                  <span className="font-display text-xl text-[#D4A849]">
                    MENU
                  </span>
                </div>
                <motion.button
                  onClick={() => setIsOpen(false)}
                  className="p-2 text-[#D4A849] hover:text-[#F5DEB3] hover:bg-[#3D2914] rounded-lg transition-colors"
                  aria-label="Close menu"
                  whileTap={{ scale: 0.95 }}
                >
                  <X size={24} />
                </motion.button>
              </div>

              {/* Nav Items */}
              <nav className="p-4 space-y-2">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a
                      href={item.to}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-4 p-4 rounded-lg hover:bg-[#3D2914] transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-[#3D2914] flex items-center justify-center text-[#D4A849] group-hover:bg-[#D4A849] group-hover:text-[#2A1A0A] transition-colors">
                        <item.icon size={20} />
                      </div>
                      <div>
                        <div className="font-heading text-[#F5DEB3] tracking-wide">
                          {item.label.toUpperCase()}
                        </div>
                        <div className="font-body text-xs text-[#8B6914]">
                          {item.description}
                        </div>
                      </div>
                    </a>
                  </motion.div>
                ))}
              </nav>

              {/* Footer CTA */}
              <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#3D2914]">
                <motion.button
                  className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-[#D4A849] text-[#2A1A0A] font-heading tracking-wider rounded-lg"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span>PLEDGE ALLEGIANCE</span>
                  <span className="text-xl">🥔</span>
                </motion.button>
                <p className="text-center text-xs text-[#5C4033] mt-3 font-body italic">
                  "The potato rises."
                </p>
              </div>

              {/* Decorative potato */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] opacity-[0.03] pointer-events-none select-none">
                🥔
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
