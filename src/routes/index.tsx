import { createFileRoute } from '@tanstack/react-router'
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  AnimatePresence,
} from 'motion/react'
import { useRef, useState, useEffect } from 'react'

export const Route = createFileRoute('/')({
  component: PotatoPropaganda,
})

// ═══════════════════════════════════════════════════════════════════════════
// THE ULTIMATE POTATO PROPAGANDA EXPERIENCE
// "From the earth we rise, to the earth we return, but the potato endures."
// ═══════════════════════════════════════════════════════════════════════════

function PotatoPropaganda() {
  const [isLoading, setIsLoading] = useState(true)
  const [konamiActivated, setKonamiActivated] = useState(false)
  const [potatoRain, setPotatoRain] = useState(false)
  const [clickCount, setClickCount] = useState(0)
  const [secretMessage, setSecretMessage] = useState(false)

  // Konami Code Detection
  useEffect(() => {
    const konamiCode = [
      'ArrowUp',
      'ArrowUp',
      'ArrowDown',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowLeft',
      'ArrowRight',
      'KeyB',
      'KeyA',
    ]
    let konamiIndex = 0

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === konamiCode[konamiIndex]) {
        konamiIndex++
        if (konamiIndex === konamiCode.length) {
          setKonamiActivated(true)
          setPotatoRain(true)
          konamiIndex = 0
          // Play celebration sound effect (browser allows after interaction)
          const audioContext = new (
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext })
              .webkitAudioContext
          )()
          const oscillator = audioContext.createOscillator()
          const gainNode = audioContext.createGain()
          oscillator.connect(gainNode)
          gainNode.connect(audioContext.destination)
          oscillator.frequency.setValueAtTime(523.25, audioContext.currentTime) // C5
          oscillator.frequency.setValueAtTime(
            659.25,
            audioContext.currentTime + 0.1,
          ) // E5
          oscillator.frequency.setValueAtTime(
            783.99,
            audioContext.currentTime + 0.2,
          ) // G5
          gainNode.gain.setValueAtTime(0.3, audioContext.currentTime)
          gainNode.gain.exponentialRampToValueAtTime(
            0.01,
            audioContext.currentTime + 0.5,
          )
          oscillator.start(audioContext.currentTime)
          oscillator.stop(audioContext.currentTime + 0.5)

          setTimeout(() => setKonamiActivated(false), 3000)
        }
      } else {
        konamiIndex = 0
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  // Loading screen
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2500)
    return () => clearTimeout(timer)
  }, [])

  // Secret message after 10 potato clicks
  useEffect(() => {
    if (clickCount >= 10 && !secretMessage) {
      setSecretMessage(true)
    }
  }, [clickCount, secretMessage])

  const handlePotatoClick = () => {
    setClickCount((prev) => prev + 1)
  }

  return (
    <div className="relative">
      {/* Loading Screen */}
      <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

      {/* Konami Code Celebration */}
      <AnimatePresence>
        {konamiActivated && <KonamiCelebration />}
      </AnimatePresence>

      {/* Potato Rain */}
      {potatoRain && <PotatoRain />}

      {/* Secret Message Modal */}
      <AnimatePresence>
        {secretMessage && (
          <SecretMessage onClose={() => setSecretMessage(false)} />
        )}
      </AnimatePresence>

      {/* Visual Overlays */}
      <div className="noise-overlay" />
      <div className="vignette-overlay" />
      <div className="scan-lines" />

      {/* Custom Cursor Trail */}
      <CursorTrail />

      {/* Main Content */}
      <HeroSection onPotatoClick={handlePotatoClick} clickCount={clickCount} />
      <MarqueeBanner />
      <ManifestoSection />
      <HistorySection />
      <StatsSection />
      <CreedSection />
      <VarietiesSection />
      <RecipesSection />
      <TestimonialsSection />
      <WorldDominationSection />
      <PledgeSection />
      <Footer />

      {/* Floating Action Potato */}
      <FloatingActionPotato
        onRainToggle={() => setPotatoRain(!potatoRain)}
        isRaining={potatoRain}
      />
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// LOADING SCREEN
// ═══════════════════════════════════════════════════════════════════════════

function LoadingScreen() {
  const messages = [
    'UNEARTHING GLORY...',
    'PEELING BACK TRUTH...',
    'MASHING EXPECTATIONS...',
    'LOADING STARCH...',
    'PREPARING DEVOTION...',
  ]
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setMessageIndex((prev) => (prev + 1) % messages.length)
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.5 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
      className="loading-screen"
    >
      <motion.div
        animate={{
          y: [0, -30, 0],
          rotate: [0, 10, -10, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 1,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="text-[10rem] mb-8"
        style={{
          filter:
            'drop-shadow(0 0 40px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 80px rgba(212, 168, 73, 0.5))',
        }}
      >
        🥔
      </motion.div>

      <motion.div
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="font-display text-3xl text-[#D4A849] tracking-[0.3em] mb-8"
      >
        {messages[messageIndex]}
      </motion.div>

      <div className="w-80 h-3 bg-[#3D2914] rounded-full overflow-hidden border-2 border-[#8B6914]">
        <motion.div
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.3, ease: 'easeInOut' }}
          className="h-full rounded-full"
          style={{
            background:
              'linear-gradient(90deg, #8B6914, #D4A849, #FFD700, #D4A849, #8B6914)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1s linear infinite',
          }}
        />
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="font-accent text-[#F5DEB3] italic mt-8 text-lg"
      >
        "The potato rises..."
      </motion.p>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// KONAMI CODE CELEBRATION
// ═══════════════════════════════════════════════════════════════════════════

function KonamiCelebration() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 2 }}
      className="fixed inset-0 z-[99998] flex items-center justify-center pointer-events-none"
      style={{
        background:
          'radial-gradient(circle, rgba(255, 215, 0, 0.9) 0%, rgba(212, 168, 73, 0.8) 30%, transparent 70%)',
      }}
    >
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          rotate: [0, 360],
        }}
        transition={{ duration: 0.5, repeat: 5 }}
        className="text-center"
      >
        <div className="text-[15rem]">🥔</div>
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 0.3, repeat: Infinity }}
          className="font-display text-6xl text-[#2A1A0A] text-shadow-divine"
        >
          POTATO POWER ACTIVATED!
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// POTATO RAIN
// ═══════════════════════════════════════════════════════════════════════════

function PotatoRain() {
  const potatoes = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 5,
    duration: 3 + Math.random() * 4,
    size: 1 + Math.random() * 2,
    rotation: Math.random() * 720 - 360,
  }))

  return (
    <div className="potato-rain-container">
      {potatoes.map((potato) => (
        <motion.div
          key={potato.id}
          className="potato-rain"
          initial={{ y: -100, x: `${potato.left}vw`, rotate: 0, opacity: 0 }}
          animate={{
            y: '100vh',
            rotate: potato.rotation,
            opacity: [0, 0.8, 0.8, 0],
          }}
          transition={{
            duration: potato.duration,
            delay: potato.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
          style={{
            left: `${potato.left}%`,
            fontSize: `${potato.size}rem`,
          }}
        >
          🥔
        </motion.div>
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// SECRET MESSAGE
// ═══════════════════════════════════════════════════════════════════════════

function SecretMessage({ onClose }: { onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[99999] flex items-center justify-center bg-black/90 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        exit={{ scale: 0, rotate: 180 }}
        transition={{ type: 'spring', bounce: 0.5 }}
        className="bg-paper p-12 rounded-lg max-w-2xl text-center relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 text-8xl animate-bounce-intense">
          🥔
        </div>

        <h2 className="font-display text-5xl text-[#8B6914] mb-6 mt-8">
          YOU HAVE BEEN CHOSEN
        </h2>

        <p className="font-accent text-2xl text-[#3D2914] mb-6 italic">
          The potato has seen your devotion. You have clicked with purpose. You
          are now officially a Tuber Guardian.
        </p>

        <div className="font-heading text-lg text-[#5C4033] mb-8">
          Secret Code:{' '}
          <span className="text-[#8B6914] font-bold">SPUD-ETERNAL-2024</span>
        </div>

        <button onClick={onClose} className="btn-potato">
          <span>I ACCEPT THIS HONOR</span>
          <span>🥔</span>
        </button>

        <p className="text-sm text-[#8B6914] mt-4 font-body">
          (Try the Konami Code for more secrets: ↑↑↓↓←→←→BA)
        </p>
      </motion.div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// CURSOR TRAIL
// ═══════════════════════════════════════════════════════════════════════════

function CursorTrail() {
  const [trail, setTrail] = useState<{ x: number; y: number; id: number }[]>([])
  const idRef = useRef(0)

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      idRef.current++
      setTrail((prev) => [
        ...prev.slice(-12),
        { x: e.clientX, y: e.clientY, id: idRef.current },
      ])
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-[9995]">
      {trail.map((point, index) => (
        <motion.div
          key={point.id}
          initial={{ opacity: 0.6, scale: 1 }}
          animate={{ opacity: 0, scale: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute text-xl"
          style={{
            left: point.x - 10,
            top: point.y - 10,
            opacity: (index / trail.length) * 0.5,
          }}
        >
          🥔
        </motion.div>
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// FLOATING ACTION POTATO
// ═══════════════════════════════════════════════════════════════════════════

function FloatingActionPotato({
  onRainToggle,
  isRaining,
}: {
  onRainToggle: () => void
  isRaining: boolean
}) {
  const [isExpanded, setIsExpanded] = useState(false)

  return (
    <motion.div
      className="fixed bottom-8 right-8 z-[9000]"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 3, type: 'spring', bounce: 0.5 }}
    >
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="absolute bottom-20 right-0 flex flex-col gap-3"
          >
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={onRainToggle}
              className="w-14 h-14 rounded-full bg-[#3D2914] border-2 border-[#D4A849] flex items-center justify-center text-2xl shadow-lg"
              title={isRaining ? 'Stop Potato Rain' : 'Make it Rain Potatoes!'}
            >
              {isRaining ? '🌧️' : '☀️'}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-14 h-14 rounded-full bg-[#3D2914] border-2 border-[#D4A849] flex items-center justify-center text-2xl shadow-lg"
              title="Back to Top"
            >
              ⬆️
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        animate={isExpanded ? { rotate: 45 } : { rotate: 0 }}
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-16 h-16 rounded-full bg-gradient-to-br from-[#FFD700] to-[#D4A849] flex items-center justify-center text-3xl shadow-xl border-4 border-[#8B6914]"
        style={{
          boxShadow:
            '0 0 30px rgba(212, 168, 73, 0.5), 0 10px 30px rgba(0, 0, 0, 0.3)',
        }}
      >
        🥔
      </motion.button>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// HERO SECTION - THE GRAND ENTRANCE
// ═══════════════════════════════════════════════════════════════════════════

function HeroSection({
  onPotatoClick,
  clickCount,
}: {
  onPotatoClick: () => void
  clickCount: number
}) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 300])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, 20])

  return (
    <section
      ref={ref}
      className="relative min-h-[120vh] flex items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 30% 10%, rgba(255, 215, 0, 0.15) 0%, transparent 40%),
          radial-gradient(ellipse at 70% 90%, rgba(139, 105, 20, 0.2) 0%, transparent 40%),
          radial-gradient(ellipse at 50% 50%, rgba(212, 168, 73, 0.1) 0%, transparent 60%),
          linear-gradient(180deg, #0D0705 0%, #1A0F05 20%, #2A1A0A 50%, #1A0F05 80%, #0D0705 100%)
        `,
      }}
    >
      {/* Animated background particles */}
      <ParticleField />

      {/* Orbiting potatoes */}
      <OrbitingPotatoes />

      {/* Decorative geometric elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Diagonal stripes top */}
        <div
          className="absolute -top-20 -left-20 w-[150%] h-40 opacity-5"
          style={{
            background:
              'repeating-linear-gradient(-45deg, var(--potato-gold), var(--potato-gold) 2px, transparent 2px, transparent 20px)',
          }}
        />
        {/* Diagonal stripes bottom */}
        <div
          className="absolute -bottom-20 -right-20 w-[150%] h-40 opacity-5"
          style={{
            background:
              'repeating-linear-gradient(45deg, var(--potato-gold), var(--potato-gold) 2px, transparent 2px, transparent 20px)',
          }}
        />

        {/* Corner flourishes */}
        <div className="absolute top-8 left-8 text-6xl opacity-20 animate-pulse-glow">
          ❧
        </div>
        <div className="absolute top-8 right-8 text-6xl opacity-20 animate-pulse-glow scale-x-[-1]">
          ❧
        </div>
        <div className="absolute bottom-8 left-8 text-6xl opacity-20 animate-pulse-glow scale-y-[-1]">
          ❧
        </div>
        <div className="absolute bottom-8 right-8 text-6xl opacity-20 animate-pulse-glow scale-[-1]">
          ❧
        </div>
      </div>

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 text-center px-4 max-w-7xl mx-auto"
      >
        {/* Stamps */}
        <motion.div
          initial={{ opacity: 0, scale: 3, rotate: -30 }}
          animate={{ opacity: 1, scale: 1, rotate: -12 }}
          transition={{
            delay: 2.8,
            type: 'spring',
            bounce: 0.4,
          }}
          className="absolute -top-8 right-4 md:right-10 lg:right-20"
        >
          <div className="propaganda-stamp text-sm md:text-lg">
            CERTIFIED TUBEROUS
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 3, rotate: 20 }}
          animate={{ opacity: 1, scale: 1, rotate: 15 }}
          transition={{
            delay: 3.0,
            type: 'spring',
            bounce: 0.4,
          }}
          className="absolute -top-4 left-4 md:left-10 lg:left-20"
        >
          <div className="propaganda-stamp-gold text-sm md:text-lg">
            EST. 8000 BCE
          </div>
        </motion.div>

        {/* Main potato - CLICKABLE */}
        <motion.div
          initial={{ scale: 0, rotate: -720 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            delay: 2.6,
            type: 'spring',
            bounce: 0.4,
            duration: 1.5,
          }}
          className="mb-8 relative"
        >
          <motion.div
            whileHover={{ scale: 1.1, rotate: [0, -10, 10, 0] }}
            whileTap={{ scale: 0.9 }}
            onClick={onPotatoClick}
            className="inline-block cursor-pointer relative"
            style={{ rotate }}
          >
            <motion.span
              className="text-[12rem] md:text-[16rem] lg:text-[20rem] inline-block"
              animate={{
                filter: [
                  'drop-shadow(0 0 30px rgba(255, 215, 0, 0.5))',
                  'drop-shadow(0 0 60px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 100px rgba(212, 168, 73, 0.4))',
                  'drop-shadow(0 0 30px rgba(255, 215, 0, 0.5))',
                ],
              }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              🥔
            </motion.span>

            {/* Click counter */}
            {clickCount > 0 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="absolute -top-4 -right-4 bg-[#9B2335] text-white font-display text-2xl w-12 h-12 rounded-full flex items-center justify-center border-4 border-[#D4A849]"
              >
                {clickCount}
              </motion.div>
            )}
          </motion.div>

          {/* Radial glow behind potato */}
          <div
            className="absolute inset-0 -z-10 opacity-50"
            style={{
              background:
                'radial-gradient(circle, rgba(255, 215, 0, 0.3) 0%, transparent 50%)',
              transform: 'scale(2)',
            }}
          />
        </motion.div>

        {/* Click instruction */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.5 }}
          className="font-body text-sm text-[#8B6914] mb-4"
        >
          (click the potato)
        </motion.p>

        {/* Main headline with glitch effect */}
        <motion.h1
          initial={{ y: 100, opacity: 0, scale: 0.5 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          transition={{
            delay: 2.8,
            type: 'spring',
            bounce: 0.3,
          }}
          className="font-display text-giga text-[#D4A849] mb-6 text-shadow-brutal glitch"
          data-text="THE POTATO"
        >
          THE POTATO
        </motion.h1>

        {/* Tagline */}
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 3.0,
            type: 'spring',
            bounce: 0.3,
          }}
          className="mb-8"
        >
          <span className="font-heading text-3xl md:text-5xl text-[#F5DEB3] tracking-[0.3em] block mb-2">
            HUMBLE
          </span>
          <span className="font-heading text-3xl md:text-5xl text-[#FFD700] tracking-[0.3em] block mb-2">
            MIGHTY
          </span>
          <span className="font-heading text-3xl md:text-5xl text-[#F5DEB3] tracking-[0.3em] block">
            ETERNAL
          </span>
        </motion.div>

        {/* Epic subtitle */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 3.2,
            type: 'spring',
            bounce: 0.3,
          }}
          className="font-accent text-xl md:text-3xl text-[#FFF8E7] italic max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          For ten thousand years, one vegetable has sustained empires, toppled
          monarchies, survived famines, and fed the dreams of billions.
          <br />
          <span className="text-[#D4A849] font-semibold">
            This is its story. This is your awakening.
          </span>
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            delay: 3.4,
            type: 'spring',
            bounce: 0.3,
          }}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            className="btn-potato text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>EMBRACE THE SPUD</span>
            <motion.span
              animate={{ rotate: [0, 20, -20, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-3xl"
            >
              🥔
            </motion.span>
          </motion.button>

          <motion.button
            className="btn-potato-outline px-8 py-4 text-lg font-heading tracking-wider"
            whileHover={{
              scale: 1.05,
              backgroundColor: 'rgba(212, 168, 73, 0.1)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>LEARN THE TRUTH</span>
            <span className="text-2xl">📜</span>
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4 }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-[#D4A849]"
          >
            <span className="font-heading text-sm tracking-[0.3em] mb-2">
              DESCEND INTO TRUTH
            </span>
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <span className="text-3xl">🥔</span>
            </motion.div>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="mt-2"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// PARTICLE FIELD
// ═══════════════════════════════════════════════════════════════════════════

function ParticleField() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 0.5 + Math.random() * 1.5,
    duration: 10 + Math.random() * 20,
  }))

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className="absolute opacity-20"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            fontSize: `${particle.size}rem`,
          }}
          animate={{
            y: [0, -100, 0],
            x: [0, Math.random() * 50 - 25, 0],
            opacity: [0.1, 0.3, 0.1],
            rotate: [0, 360],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            ease: 'linear',
          }}
        >
          🥔
        </motion.div>
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// ORBITING POTATOES
// ═══════════════════════════════════════════════════════════════════════════

function OrbitingPotatoes() {
  const orbits = [
    { radius: 250, duration: 20, size: '3rem', delay: 0 },
    { radius: 350, duration: 25, size: '2.5rem', delay: 5 },
    { radius: 450, duration: 30, size: '2rem', delay: 10 },
  ]

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      {orbits.map((orbit, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{ fontSize: orbit.size }}
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: orbit.duration,
            repeat: Infinity,
            ease: 'linear',
            delay: orbit.delay,
          }}
        >
          <div
            className="opacity-30"
            style={{
              transform: `translateX(${orbit.radius}px)`,
            }}
          >
            🥔
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// MARQUEE BANNER
// ═══════════════════════════════════════════════════════════════════════════

function MarqueeBanner() {
  const items1 = [
    "THE PEOPLE'S VEGETABLE",
    '🥔',
    'GLORY TO THE TUBER',
    '🥔',
    'UNDERGROUND EXCELLENCE',
    '🥔',
    'STARCH IS STRENGTH',
    '🥔',
    'FROM ANDES TO WORLD',
    '🥔',
    "FAMINE'S FOE",
    '🥔',
    'SOLANUM TUBEROSUM',
    '🥔',
    "EARTH'S GREATEST GIFT",
    '🥔',
  ]

  const items2 = [
    'MASH IT',
    '🍟',
    'FRY IT',
    '🥔',
    'BAKE IT',
    '🍟',
    'BOIL IT',
    '🥔',
    'ROAST IT',
    '🍟',
    'HASH IT',
    '🥔',
    'WORSHIP IT',
    '🍟',
    'PRAISE IT',
    '🥔',
  ]

  return (
    <div className="relative overflow-hidden">
      {/* Top marquee */}
      <div className="py-4 bg-[#D4A849] relative">
        <div className="absolute inset-0 bg-stripes-diagonal opacity-20" />
        <div className="flex animate-marquee whitespace-nowrap">
          {[...items1, ...items1].map((item, i) => (
            <span
              key={i}
              className="font-display text-2xl md:text-4xl text-[#2A1A0A] mx-6 md:mx-10"
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom marquee - reversed */}
      <div className="py-3 bg-[#9B2335]">
        <div className="flex animate-marquee-reverse whitespace-nowrap">
          {[...items2, ...items2].map((item, i) => (
            <span
              key={i}
              className="font-display text-xl md:text-2xl text-[#FFF8E7] mx-6 md:mx-8"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// MANIFESTO SECTION
// ═══════════════════════════════════════════════════════════════════════════

function ManifestoSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-24 md:py-40 px-4 bg-gradient-underground relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-halftone opacity-30" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="poster-frame text-center"
        >
          <motion.div
            initial={{ y: -50, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="text-8xl mb-8"
          >
            🥔
          </motion.div>

          <motion.h2
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="font-display text-5xl md:text-7xl text-[#D4A849] mb-8 text-shadow-glow"
          >
            THE POTATO MANIFESTO
          </motion.h2>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={isInView ? { y: 0, opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
            className="font-accent text-xl md:text-2xl text-[#F5DEB3] leading-relaxed space-y-6 max-w-3xl mx-auto"
          >
            <p>
              <span className="text-4xl font-bold text-[#D4A849]">
                WE HOLD THESE TRUTHS
              </span>{' '}
              to be self-evident:
            </p>
            <p>
              That all vegetables are <em>not</em> created equal. That among
              them, one rises above —{' '}
              <span className="text-[#FFD700] font-bold">
                humble in origin, mighty in purpose
              </span>
              .
            </p>
            <p>
              The POTATO asks not for glory. It demands no praise. It grows in
              darkness so that{' '}
              <span className="text-[#D4A849]">you may walk in light</span>.
            </p>
            <p>
              It has fed the hungry masses when wheat failed. It has sustained
              nations through their darkest hours. It has been boiled, mashed,
              fried, and baked — and through it all,{' '}
              <span className="text-[#FFD700] font-bold">it endures</span>.
            </p>
          </motion.div>

          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={isInView ? { scale: 1, rotate: 0 } : {}}
            transition={{ delay: 0.8, type: 'spring', bounce: 0.5 }}
            className="mt-12"
          >
            <div className="propaganda-stamp-gold inline-block animate-stamp">
              TRUTH CERTIFIED
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// HISTORY SECTION
// ═══════════════════════════════════════════════════════════════════════════

function HistorySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const timeline = [
    {
      year: '8000 BCE',
      event:
        'The Inca first cultivate the potato in the Peruvian Andes. Civilization begins.',
      icon: '🏔️',
      color: '#4A5D23',
    },
    {
      year: '1532',
      event:
        'Spanish conquistadors discover the potato. The world will never be the same.',
      icon: '⛵',
      color: '#DAA520',
    },
    {
      year: '1600s',
      event: "Europe resists the potato, calling it 'devil's apple'. Fools.",
      icon: '😈',
      color: '#9B2335',
    },
    {
      year: '1774',
      event:
        'Frederick the Great forces Prussian peasants to plant potatoes. Wisdom prevails.',
      icon: '👑',
      color: '#FFD700',
    },
    {
      year: '1845',
      event: 'The Irish Potato Famine. 1 million perish. We must never forget.',
      icon: '🖤',
      color: '#2A1A0A',
    },
    {
      year: '1952',
      event:
        'Mr. Potato Head becomes first toy advertised on TV. Cultural domination begins.',
      icon: '🎭',
      color: '#B87333',
    },
    {
      year: '1995',
      event:
        'Potato becomes first vegetable grown in space. The cosmos embraces the tuber.',
      icon: '🚀',
      color: '#4169E1',
    },
    {
      year: 'TODAY',
      event:
        '4th most important crop. 1.5 billion people depend on it daily. The revolution continues.',
      icon: '🌍',
      color: '#D4A849',
    },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-40 px-4 relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #2A1A0A 0%, #3D2914 50%, #2A1A0A 100%)',
      }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] opacity-5 pointer-events-none">
        <div className="text-[30rem] leading-none">🥔</div>
      </div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] opacity-5 pointer-events-none">
        <div className="text-[30rem] leading-none transform scale-x-[-1]">
          🥔
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-6xl md:text-8xl text-[#D4A849] mb-4 text-shadow-brutal">
            THE SACRED HISTORY
          </h2>
          <p className="font-accent text-2xl text-[#F5DEB3] italic">
            Ten millennia of quiet revolution
          </p>
          <div className="divider-ornate mt-8" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 md:w-2 bg-gradient-to-b from-[#D4A849] via-[#8B6914] to-[#D4A849] transform md:-translate-x-1/2 rounded-full" />

          {timeline.map((item, index) => (
            <TimelineItem
              key={item.year}
              item={item}
              index={index}
              isEven={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineItem({
  item,
  index,
  isEven,
}: {
  item: { year: string; event: string; icon: string; color: string }
  index: number
  isEven: boolean
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -100 : 100 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        type: 'spring',
        bounce: 0.3,
        delay: index * 0.1,
      }}
      className={`relative flex items-center mb-16 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-row`}
    >
      {/* Content */}
      <div
        className={`ml-16 md:ml-0 md:w-5/12 ${isEven ? 'md:pr-16 md:text-right' : 'md:pl-16 md:text-left'}`}
      >
        <motion.div
          whileHover={{ scale: 1.02, y: -5 }}
          className="card-divine p-8 rounded-xl"
          style={{
            borderColor: item.color,
            boxShadow: `0 0 30px ${item.color}33`,
          }}
        >
          <span className="text-5xl mb-4 block">{item.icon}</span>
          <span
            className="font-display text-4xl md:text-5xl block mb-3"
            style={{ color: item.color }}
          >
            {item.year}
          </span>
          <p className="font-body text-lg text-[#FFF8E7] leading-relaxed">
            {item.event}
          </p>
        </motion.div>
      </div>

      {/* Center node */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ type: 'spring', bounce: 0.5, delay: index * 0.1 + 0.2 }}
        className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 z-10"
      >
        <div
          className="w-12 h-12 md:w-16 md:h-16 rounded-full flex items-center justify-center text-2xl md:text-3xl border-4"
          style={{
            backgroundColor: item.color,
            borderColor: '#D4A849',
            boxShadow: `0 0 20px ${item.color}66`,
          }}
        >
          🥔
        </div>
      </motion.div>

      {/* Spacer for desktop */}
      <div className="hidden md:block md:w-5/12" />
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// STATS SECTION
// ═══════════════════════════════════════════════════════════════════════════

function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    {
      number: '4,000+',
      label: 'Sacred Varieties',
      icon: '🥔',
      description: 'Each one unique, each one perfect',
    },
    {
      number: '376M',
      label: 'Tonnes Harvested Yearly',
      icon: '📦',
      description: 'Mountains of golden glory',
    },
    {
      number: '1.5B',
      label: 'Humans Fed Daily',
      icon: '🌍',
      description: 'The world depends on the tuber',
    },
    {
      number: '10,000',
      label: 'Years of Cultivation',
      icon: '⏳',
      description: 'Ancient wisdom, eternal harvest',
    },
    {
      number: '77%',
      label: 'Water Content',
      icon: '💧',
      description: 'Hydration and nutrition in one',
    },
    {
      number: '#4',
      label: 'Most Important Crop',
      icon: '🏆',
      description: 'After rice, wheat, and maize',
    },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-40 px-4 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at center, rgba(212, 168, 73, 0.15) 0%, transparent 50%),
          linear-gradient(135deg, #1A0F05 0%, #2A1A0A 50%, #1A0F05 100%)
        `,
      }}
    >
      {/* Animated background grid */}
      <div className="absolute inset-0 bg-grid opacity-20" />

      {/* Rotating potato background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          className="text-[50rem] opacity-[0.02]"
        >
          🥔
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-6xl md:text-8xl text-[#D4A849] mb-4 text-shadow-brutal">
            STATISTICS OF GLORY
          </h2>
          <p className="font-accent text-2xl text-[#F5DEB3] italic">
            Numbers that speak louder than words
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function StatCard({
  stat,
  index,
  isInView,
}: {
  stat: { number: string; label: string; icon: string; description: string }
  index: number
  isInView: boolean
}) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -30 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{
        type: 'spring',
        bounce: 0.4,
        delay: index * 0.1,
      }}
      whileHover={{
        scale: 1.05,
        y: -10,
        rotateY: 5,
      }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative group perspective-1000"
    >
      <div
        className="p-10 rounded-2xl relative overflow-hidden h-full"
        style={{
          background:
            'linear-gradient(145deg, rgba(92, 64, 51, 0.9) 0%, rgba(42, 26, 10, 0.95) 100%)',
          border: '3px solid rgba(212, 168, 73, 0.3)',
          boxShadow: isHovered
            ? '0 0 40px rgba(212, 168, 73, 0.3), 0 20px 40px rgba(0, 0, 0, 0.4)'
            : '0 10px 30px rgba(0, 0, 0, 0.3)',
        }}
      >
        {/* Glow effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background:
              'radial-gradient(circle at center, rgba(212, 168, 73, 0.2) 0%, transparent 70%)',
          }}
        />

        {/* Icon */}
        <motion.div
          animate={
            isHovered
              ? {
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }
              : {}
          }
          transition={{ duration: 0.5 }}
          className="text-6xl mb-6 relative z-10"
        >
          {stat.icon}
        </motion.div>

        {/* Number */}
        <div className="font-display text-5xl md:text-6xl text-[#D4A849] mb-2 relative z-10 text-shadow-glow">
          {stat.number}
        </div>

        {/* Label */}
        <div className="font-heading text-xl text-[#F5DEB3] tracking-wider uppercase mb-3 relative z-10">
          {stat.label}
        </div>

        {/* Description */}
        <p className="font-body text-sm text-[#8B6914] relative z-10">
          {stat.description}
        </p>

        {/* Bottom accent */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
          style={{
            background:
              'linear-gradient(90deg, transparent, #D4A849, transparent)',
          }}
        />
      </div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// CREED SECTION
// ═══════════════════════════════════════════════════════════════════════════

function CreedSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const verses = [
    {
      text: 'I believe in the Potato, the humble tuber underground, silent guardian of the starving, friend to peasant and king alike.',
      delay: 0.4,
    },
    {
      text: 'I believe in its VERSATILITY — mashed, fried, baked, or boiled, in soup, in salad, in spirit distilled, it transforms and transcends.',
      delay: 0.6,
    },
    {
      text: 'I believe in its RESILIENCE — thriving where wheat fails, growing in soil too poor for others, asking little, giving much.',
      delay: 0.8,
    },
    {
      text: 'I believe in its SACRIFICE — feeding billions who know not its name, sustaining nations through their darkest hours.',
      delay: 1.0,
    },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-40 px-4 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #2A1A0A 0%, #1A0F05 100%)',
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 bg-halftone-large opacity-10" />

      {/* Spotlight effect */}
      <div className="spotlight absolute inset-0" />

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-6xl md:text-8xl text-[#D4A849] mb-4 text-shadow-divine">
            THE POTATO CREED
          </h2>
          <div className="divider-ornate" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ type: 'spring', bounce: 0.2, delay: 0.2 }}
          className="bg-paper p-10 md:p-16 rounded-xl relative"
          style={{
            boxShadow:
              '0 30px 80px rgba(0, 0, 0, 0.6), inset 0 0 150px rgba(139, 105, 20, 0.1)',
          }}
        >
          {/* Decorative corners */}
          <div className="absolute top-6 left-6 text-5xl opacity-30 text-[#8B6914]">
            ❧
          </div>
          <div className="absolute top-6 right-6 text-5xl opacity-30 text-[#8B6914] scale-x-[-1]">
            ❧
          </div>
          <div className="absolute bottom-6 left-6 text-5xl opacity-30 text-[#8B6914] scale-y-[-1]">
            ❧
          </div>
          <div className="absolute bottom-6 right-6 text-5xl opacity-30 text-[#8B6914] scale-[-1]">
            ❧
          </div>

          <div className="font-accent text-xl md:text-2xl leading-relaxed space-y-8 text-[#3D2914] text-center">
            {verses.map((verse, index) => (
              <motion.p
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: verse.delay, type: 'spring', bounce: 0.3 }}
              >
                {index === 0 && (
                  <span className="text-5xl font-bold text-[#8B6914]">I</span>
                )}
                {verse.text}
              </motion.p>
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 1.2, type: 'spring', bounce: 0.5 }}
              className="pt-8 border-t-2 border-[#D4A849] mt-8"
            >
              <p className="text-3xl md:text-4xl font-bold text-[#8B6914]">
                The Potato is the People's Vegetable.
              </p>
              <p className="text-3xl md:text-4xl font-bold text-[#5C4033] mt-2">
                And the People shall not go hungry.
              </p>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              delay: 1.5,
              type: 'spring',
              bounce: 0.6,
            }}
            className="flex justify-center mt-10"
          >
            <span className="text-8xl animate-pulse-glow-intense">🥔</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// VARIETIES SECTION
// ═══════════════════════════════════════════════════════════════════════════

function VarietiesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const varieties = [
    {
      name: 'RUSSET BURBANK',
      tagline: 'The Workhorse',
      description:
        "King of French fries. Idaho's golden child. The backbone of fast food empires.",
      color: '#8B6914',
      origin: 'USA',
      use: 'Frying, Baking',
    },
    {
      name: 'YUKON GOLD',
      tagline: 'The Luxurious',
      description:
        'Buttery flesh, golden soul. The luxury of the common folk made manifest.',
      color: '#FFD700',
      origin: 'Canada',
      use: 'Mashing, Roasting',
    },
    {
      name: 'PURPLE MAJESTY',
      tagline: 'The Rebel',
      description:
        'Antioxidant royalty. Unapologetically vibrant. Defies expectations.',
      color: '#6B238E',
      origin: 'Colorado',
      use: 'Salads, Chips',
    },
    {
      name: 'FINGERLING',
      tagline: 'The Elegant',
      description:
        "Petite perfection. The gourmet's secret weapon. Restaurant darling.",
      color: '#DEB887',
      origin: 'Europe',
      use: 'Roasting, Salads',
    },
    {
      name: 'KENNEBEC',
      tagline: 'The Crispy',
      description:
        "Chip perfection incarnate. Crispy destiny awaits. The snacker's dream.",
      color: '#F5DEB3',
      origin: 'Maine',
      use: 'Chips, Frying',
    },
    {
      name: 'PAPA NEGRA',
      tagline: 'The Ancient',
      description:
        'Peruvian heritage. Dark skin, profound soul. 10,000 years of wisdom.',
      color: '#2F1810',
      origin: 'Peru',
      use: 'Traditional dishes',
    },
    {
      name: 'RED BLISS',
      tagline: 'The Festive',
      description:
        'Vibrant skin, waxy texture. Perfect for potato salad. Picnic royalty.',
      color: '#C41E3A',
      origin: 'Americas',
      use: 'Boiling, Salads',
    },
    {
      name: 'GERMAN BUTTERBALL',
      tagline: 'The Smooth',
      description:
        'Creamy, smooth, and rich. Makes the silkiest mash known to humankind.',
      color: '#F0E68C',
      origin: 'Germany',
      use: 'Mashing, Baking',
    },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-40 px-4 relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #3D2914 0%, #2A1A0A 50%, #3D2914 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-6xl md:text-8xl text-[#D4A849] mb-4 text-shadow-brutal">
            VARIETIES OF EXCELLENCE
          </h2>
          <p className="font-accent text-2xl text-[#F5DEB3] italic mb-4">
            4,000+ varieties. Each one a masterpiece.
          </p>
          <p className="font-heading text-lg text-[#8B6914] tracking-wider">
            HERE ARE BUT A FEW OF THE CHOSEN ONES
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {varieties.map((variety, index) => (
            <VarietyCard
              key={variety.name}
              variety={variety}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function VarietyCard({
  variety,
  index,
  isInView,
}: {
  variety: {
    name: string
    tagline: string
    description: string
    color: string
    origin: string
    use: string
  }
  index: number
  isInView: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80, rotateY: -30 }}
      animate={isInView ? { opacity: 1, y: 0, rotateY: 0 } : {}}
      transition={{
        type: 'spring',
        bounce: 0.3,
        delay: index * 0.08,
      }}
      whileHover={{
        y: -15,
        scale: 1.03,
        transition: { type: 'spring', bounce: 0.4 },
      }}
      className="group"
    >
      <div
        className="p-6 rounded-xl h-full relative overflow-hidden"
        style={{
          background: `linear-gradient(165deg, ${variety.color}33 0%, #2A1A0A 60%, #1A0F05 100%)`,
          border: `2px solid ${variety.color}66`,
          boxShadow: `0 10px 40px rgba(0, 0, 0, 0.4)`,
        }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${variety.color}44 0%, transparent 60%)`,
          }}
        />

        {/* Color indicator with potato */}
        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
          className="w-20 h-20 rounded-full mb-4 relative z-10 flex items-center justify-center text-4xl mx-auto"
          style={{
            background: `linear-gradient(135deg, ${variety.color} 0%, ${variety.color}99 100%)`,
            boxShadow: `0 8px 30px ${variety.color}66, inset 0 -4px 10px rgba(0,0,0,0.3)`,
          }}
        >
          🥔
        </motion.div>

        <div className="relative z-10 text-center">
          <span
            className="font-body text-xs tracking-widest"
            style={{ color: variety.color }}
          >
            {variety.origin}
          </span>
          <h3 className="font-display text-xl text-[#F5DEB3] mt-1 mb-1">
            {variety.name}
          </h3>
          <p
            className="font-heading text-sm tracking-wider mb-3"
            style={{ color: variety.color }}
          >
            {variety.tagline}
          </p>
          <p className="font-body text-sm text-[#FFF8E7] opacity-80 leading-relaxed mb-4">
            {variety.description}
          </p>
          <div
            className="inline-block px-3 py-1 rounded-full text-xs font-heading tracking-wider"
            style={{
              background: `${variety.color}22`,
              border: `1px solid ${variety.color}44`,
              color: variety.color,
            }}
          >
            {variety.use}
          </div>
        </div>

        {/* Bottom line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
          style={{ background: variety.color }}
        />
      </div>
    </motion.div>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// RECIPES SECTION
// ═══════════════════════════════════════════════════════════════════════════

function RecipesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const recipes = [
    {
      name: 'FRENCH FRIES',
      emoji: '🍟',
      description: 'Crispy golden perfection',
      popularity: '98%',
    },
    {
      name: 'MASHED',
      emoji: '🥣',
      description: 'Creamy comfort incarnate',
      popularity: '95%',
    },
    {
      name: 'BAKED',
      emoji: '🥔',
      description: 'Simple. Pure. Divine.',
      popularity: '92%',
    },
    {
      name: 'HASH BROWNS',
      emoji: '🍳',
      description: "Breakfast's best friend",
      popularity: '89%',
    },
    {
      name: 'CHIPS/CRISPS',
      emoji: '🥔',
      description: 'The ultimate snack',
      popularity: '97%',
    },
    {
      name: 'VODKA',
      emoji: '🥃',
      description: 'Liquid potato wisdom',
      popularity: '85%',
    },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 px-4 relative overflow-hidden bg-[#1A0F05]"
    >
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl text-[#D4A849] mb-4">
            SACRED PREPARATIONS
          </h2>
          <p className="font-accent text-xl text-[#F5DEB3] italic">
            The many forms of potato perfection
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {recipes.map((recipe, index) => (
            <motion.div
              key={recipe.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.1, type: 'spring', bounce: 0.4 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="text-center p-6 rounded-xl bg-gradient-to-b from-[#3D2914] to-[#2A1A0A] border-2 border-[#8B6914]/50"
            >
              <motion.div
                whileHover={{ rotate: [0, -10, 10, 0] }}
                className="text-6xl mb-4"
              >
                {recipe.emoji}
              </motion.div>
              <h3 className="font-display text-xl text-[#D4A849] mb-2">
                {recipe.name}
              </h3>
              <p className="font-body text-sm text-[#F5DEB3] mb-3">
                {recipe.description}
              </p>
              <div className="flex items-center justify-center gap-2">
                <div className="w-full h-2 bg-[#1A0F05] rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={isInView ? { width: recipe.popularity } : {}}
                    transition={{ delay: index * 0.1 + 0.5, duration: 1 }}
                    className="h-full bg-gradient-to-r from-[#8B6914] to-[#D4A849] rounded-full"
                  />
                </div>
                <span className="font-heading text-sm text-[#D4A849]">
                  {recipe.popularity}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// TESTIMONIALS SECTION
// ═══════════════════════════════════════════════════════════════════════════

function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const testimonials = [
    {
      quote:
        'What I say is that, if a man really likes potatoes, he must be a pretty decent sort of fellow.',
      author: 'A.A. Milne',
      title: 'Creator of Winnie-the-Pooh',
      year: '1920',
    },
    {
      quote:
        'I appreciate the potato only as a protection against famine, except for that, I know of nothing more eminently tasteless.',
      author: 'Brillat-Savarin',
      title: 'He was tragically wrong.',
      year: '1825',
      wrong: true,
    },
    {
      quote: 'Let the sky rain potatoes.',
      author: 'William Shakespeare',
      title: 'The Merry Wives of Windsor',
      year: '1597',
    },
    {
      quote:
        "Pray for peace and grace and spiritual food, For wisdom and guidance, for all these are good, but don't forget the potatoes.",
      author: 'John Tyler Pettee',
      title: 'Prayer for the Potatoes',
      year: '1875',
    },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-40 px-4 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #2A1A0A 0%, #1A0F05 100%)',
      }}
    >
      {/* Giant background potato */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[60rem] opacity-[0.02] select-none pointer-events-none">
        🥔
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-20"
        >
          <h2 className="font-display text-6xl md:text-8xl text-[#D4A849] mb-4 text-shadow-brutal">
            WORDS OF THE ENLIGHTENED
          </h2>
          <p className="font-accent text-2xl text-[#F5DEB3] italic">
            Those who spoke truth to power
          </p>
        </motion.div>

        <div className="space-y-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, x: index % 2 === 0 ? -100 : 100 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                type: 'spring',
                bounce: 0.3,
                delay: index * 0.15,
              }}
            >
              <div
                className="quote-block rounded-xl"
                style={{
                  borderLeftColor: testimonial.wrong ? '#9B2335' : '#D4A849',
                }}
              >
                <p className="relative z-10 text-[#FFF8E7] text-xl md:text-2xl">
                  "{testimonial.quote}"
                </p>
                <div className="mt-8 flex items-center gap-4">
                  <motion.span
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.5 }}
                    className="text-4xl"
                  >
                    🥔
                  </motion.span>
                  <div>
                    <div className="font-heading text-xl text-[#D4A849]">
                      {testimonial.author}
                    </div>
                    <div
                      className={`font-body text-sm ${testimonial.wrong ? 'text-[#9B2335] font-bold italic' : 'text-[#F5DEB3] opacity-70'}`}
                    >
                      {testimonial.title}
                    </div>
                    <div className="font-heading text-xs text-[#8B6914] mt-1">
                      {testimonial.year}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// WORLD DOMINATION MAP
// ═══════════════════════════════════════════════════════════════════════════

function WorldDominationSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const countries = [
    {
      name: 'China',
      production: '94M tonnes',
      position: { top: '35%', left: '72%' },
    },
    {
      name: 'India',
      production: '54M tonnes',
      position: { top: '45%', left: '65%' },
    },
    {
      name: 'Russia',
      production: '22M tonnes',
      position: { top: '25%', left: '60%' },
    },
    {
      name: 'USA',
      production: '19M tonnes',
      position: { top: '35%', left: '18%' },
    },
    {
      name: 'Germany',
      production: '11M tonnes',
      position: { top: '30%', left: '48%' },
    },
    {
      name: 'Peru',
      production: '5M tonnes',
      position: { top: '65%', left: '25%' },
    },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-40 px-4 relative overflow-hidden"
      style={{
        background:
          'linear-gradient(180deg, #1A0F05 0%, #2A1A0A 50%, #1A0F05 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl text-[#D4A849] mb-4 text-shadow-brutal">
            GLOBAL DOMINATION
          </h2>
          <p className="font-accent text-xl text-[#F5DEB3] italic">
            The potato's reach knows no bounds
          </p>
        </motion.div>

        {/* Simplified world map representation */}
        <div
          className="relative w-full aspect-[2/1] rounded-xl overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #3D2914 0%, #2A1A0A 100%)',
            border: '4px solid #8B6914',
          }}
        >
          {/* Grid overlay */}
          <div className="absolute inset-0 bg-grid opacity-20" />

          {/* Country markers */}
          {countries.map((country, index) => (
            <motion.div
              key={country.name}
              initial={{ scale: 0, opacity: 0 }}
              animate={isInView ? { scale: 1, opacity: 1 } : {}}
              transition={{
                delay: index * 0.15 + 0.5,
                type: 'spring',
                bounce: 0.5,
              }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 group"
              style={{ top: country.position.top, left: country.position.left }}
            >
              <motion.div
                animate={{ scale: [1, 1.2, 1] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.3,
                }}
                className="relative"
              >
                <span className="text-3xl md:text-4xl cursor-pointer">🥔</span>
                <div className="absolute -top-2 -right-2 w-4 h-4 bg-[#D4A849] rounded-full animate-ping" />
              </motion.div>

              {/* Tooltip */}
              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover:opacity-100 transition-opacity bg-[#D4A849] text-[#2A1A0A] px-3 py-2 rounded-lg whitespace-nowrap pointer-events-none z-10">
                <div className="font-heading text-sm">{country.name}</div>
                <div className="font-display text-lg">{country.production}</div>
              </div>
            </motion.div>
          ))}

          {/* Legend */}
          <div className="absolute bottom-4 right-4 bg-[#2A1A0A]/80 p-4 rounded-lg border border-[#8B6914]">
            <div className="font-heading text-sm text-[#D4A849] mb-2">
              TOP PRODUCERS
            </div>
            <div className="text-2xl">🥔 = Major Production</div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1.5 }}
          className="text-center mt-8 font-accent text-lg text-[#8B6914] italic"
        >
          376 million tonnes produced annually. The earth yields to the potato.
        </motion.p>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// PLEDGE SECTION - CALL TO ACTION
// ═══════════════════════════════════════════════════════════════════════════

function PledgeSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [pledgeCount, setPledgeCount] = useState(847293)

  useEffect(() => {
    if (isInView) {
      const interval = setInterval(() => {
        setPledgeCount((prev) => prev + Math.floor(Math.random() * 3))
      }, 2000)
      return () => clearInterval(interval)
    }
  }, [isInView])

  return (
    <section
      ref={ref}
      className="py-24 md:py-48 px-4 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 50% 50%, rgba(255, 215, 0, 0.2) 0%, transparent 50%),
          radial-gradient(ellipse at 20% 80%, rgba(212, 168, 73, 0.15) 0%, transparent 40%),
          radial-gradient(ellipse at 80% 20%, rgba(155, 35, 53, 0.1) 0%, transparent 40%),
          linear-gradient(180deg, #2A1A0A 0%, #3D2914 50%, #2A1A0A 100%)
        `,
      }}
    >
      {/* Animated background potatoes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl md:text-8xl opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -50, 0],
              rotate: [0, 20, -20, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            🥔
          </motion.div>
        ))}
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={isInView ? { scale: 1, rotate: 0 } : {}}
          transition={{
            type: 'spring',
            bounce: 0.5,
            duration: 1,
          }}
          className="mb-10"
        >
          <span
            className="text-[10rem] md:text-[15rem] inline-block"
            style={{
              filter:
                'drop-shadow(0 0 50px rgba(255, 215, 0, 0.8)) drop-shadow(0 0 100px rgba(212, 168, 73, 0.5))',
            }}
          >
            🥔
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3, delay: 0.2 }}
          className="font-display text-giga text-[#D4A849] mb-8 text-shadow-divine"
        >
          JOIN US
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3, delay: 0.4 }}
          className="font-accent text-2xl md:text-4xl text-[#F5DEB3] italic mb-8 leading-relaxed"
        >
          Today you learned the truth.
          <br />
          <span className="text-[#FFD700]">Tomorrow you spread the word.</span>
        </motion.p>

        {/* Live pledge counter */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="mb-12 p-6 rounded-xl inline-block"
          style={{
            background: 'rgba(42, 26, 10, 0.8)',
            border: '2px solid #D4A849',
          }}
        >
          <div className="font-heading text-sm text-[#8B6914] tracking-widest mb-2">
            FAITHFUL DEVOTEES WORLDWIDE
          </div>
          <div className="font-display text-5xl md:text-7xl text-[#FFD700] text-shadow-glow">
            {pledgeCount.toLocaleString()}
          </div>
          <div className="font-body text-sm text-[#F5DEB3] mt-2">
            and counting...
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          <motion.button
            className="btn-potato text-xl px-12 py-6"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setPledgeCount((prev) => prev + 1)}
          >
            <span>PLEDGE ALLEGIANCE</span>
            <motion.span
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="text-3xl"
            >
              🥔
            </motion.span>
          </motion.button>

          <motion.button
            className="btn-potato-outline px-10 py-5 text-lg"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>SPREAD THE GOSPEL</span>
            <span className="text-2xl">📢</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.5, rotate: -30 }}
          animate={isInView ? { opacity: 1, scale: 1, rotate: -12 } : {}}
          transition={{ delay: 1.2, type: 'spring', bounce: 0.5 }}
          className="mt-16"
        >
          <div className="propaganda-stamp-gold inline-block text-2xl px-8 py-4">
            POTATO APPROVED
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ═══════════════════════════════════════════════════════════════════════════
// FOOTER
// ═══════════════════════════════════════════════════════════════════════════

function Footer() {
  return (
    <footer className="py-16 px-4 bg-[#0D0705] border-t-4 border-[#D4A849] relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 bg-halftone opacity-10" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Logo section */}
          <div className="flex items-center gap-6">
            <motion.span
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-7xl"
            >
              🥔
            </motion.span>
            <div>
              <div className="font-display text-4xl text-[#D4A849]">
                THE POTATO
              </div>
              <div className="font-heading text-sm text-[#8B6914] tracking-[0.3em]">
                EST. 8000 BCE
              </div>
              <div className="font-body text-xs text-[#5C4033] mt-1">
                The People's Vegetable
              </div>
            </div>
          </div>

          {/* Quote */}
          <div className="text-center lg:text-right max-w-md">
            <p className="font-accent text-xl text-[#F5DEB3] italic leading-relaxed">
              "From the earth we rise,
              <br />
              to the earth we return,
              <br />
              <span className="text-[#D4A849] font-semibold">
                but the potato endures.
              </span>
              "
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-px bg-gradient-to-r from-transparent via-[#8B6914] to-transparent" />

        {/* Bottom section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <p className="font-body text-sm text-[#5C4033]">
              A humble tribute to{' '}
              <span className="text-[#8B6914]">Solanum tuberosum</span>
            </p>
            <p className="font-body text-xs text-[#3D2914] mt-1">
              The tuber that changed the world. May it reign forever.
            </p>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-heading text-xs text-[#5C4033] tracking-wider">
              POWERED BY STARCH & DEVOTION
            </span>
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-2xl"
            >
              🥔
            </motion.span>
          </div>
        </div>

        {/* Easter egg text */}
        <p className="text-center text-[8px] text-[#1A0F05] mt-8 select-none">
          Konami code unlocks secrets. Click the potato 10 times for
          enlightenment. The tuber sees all.
        </p>
      </div>
    </footer>
  )
}
