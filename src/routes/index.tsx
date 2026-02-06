import { createFileRoute } from '@tanstack/react-router'
import { motion, useScroll, useTransform, useInView } from 'motion/react'
import { useRef } from 'react'

export const Route = createFileRoute('/')({
  component: PotatoPropaganda,
})

function PotatoPropaganda() {
  return (
    <div className="relative">
      {/* Noise overlay for texture */}
      <div className="noise-overlay" />

      {/* Hero Section */}
      <HeroSection />

      {/* Marquee Banner */}
      <MarqueeBanner />

      {/* The Sacred History */}
      <HistorySection />

      {/* Statistics of Glory */}
      <StatsSection />

      {/* The Potato Creed */}
      <CreedSection />

      {/* Varieties of Excellence */}
      <VarietiesSection />

      {/* Testimonials from the Enlightened */}
      <TestimonialsSection />

      {/* Call to Action */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </div>
  )
}

function HeroSection() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [0, 200])
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.8])

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at 30% 20%, rgba(212, 168, 73, 0.15) 0%, transparent 50%),
          radial-gradient(ellipse at 70% 80%, rgba(139, 105, 20, 0.2) 0%, transparent 50%),
          linear-gradient(180deg, #2A1A0A 0%, #3D2914 50%, #2A1A0A 100%)
        `,
      }}
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Floating potatoes */}
        <motion.div
          className="absolute top-[15%] left-[10%] text-8xl opacity-20"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 10, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          🥔
        </motion.div>
        <motion.div
          className="absolute top-[25%] right-[15%] text-6xl opacity-15"
          animate={{
            y: [0, -20, 0],
            rotate: [0, -15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 1,
          }}
        >
          🥔
        </motion.div>
        <motion.div
          className="absolute bottom-[30%] left-[20%] text-7xl opacity-10"
          animate={{
            y: [0, -25, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 2,
          }}
        >
          🥔
        </motion.div>
        <motion.div
          className="absolute bottom-[20%] right-[10%] text-9xl opacity-10"
          animate={{
            y: [0, -35, 0],
            rotate: [0, -8, 0],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.5,
          }}
        >
          🥔
        </motion.div>

        {/* Geometric accents */}
        <div
          className="absolute top-0 left-0 w-full h-24"
          style={{
            background:
              'repeating-linear-gradient(-45deg, transparent, transparent 20px, rgba(212, 168, 73, 0.05) 20px, rgba(212, 168, 73, 0.05) 40px)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-full h-24"
          style={{
            background:
              'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(212, 168, 73, 0.05) 20px, rgba(212, 168, 73, 0.05) 40px)',
          }}
        />
      </div>

      <motion.div
        style={{ y, opacity, scale }}
        className="relative z-10 text-center px-4 max-w-6xl mx-auto"
      >
        {/* Stamp */}
        <motion.div
          initial={{ opacity: 0, scale: 2, rotate: -15 }}
          animate={{ opacity: 1, scale: 1, rotate: -12 }}
          transition={{
            duration: 0.6,
            type: 'spring',
            bounce: 0.4,
            delay: 0.2,
          }}
          className="absolute -top-4 right-4 md:right-20 lg:right-32"
        >
          <div className="propaganda-stamp text-sm md:text-base">APPROVED</div>
        </motion.div>

        {/* Main potato icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            bounce: 0.5,
            duration: 1,
          }}
          className="mb-8"
        >
          <span className="potato-icon-xl filter drop-shadow-[0_0_60px_rgba(212,168,73,0.5)]">
            🥔
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            bounce: 0.3,
            delay: 0.3,
          }}
          className="font-display text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-[#D4A849] mb-4 text-shadow-dramatic"
        >
          THE POTATO
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            bounce: 0.3,
            delay: 0.5,
          }}
          className="font-heading text-2xl sm:text-3xl md:text-4xl text-[#F5DEB3] tracking-[0.2em] mb-8"
        >
          HUMBLE. MIGHTY. ETERNAL.
        </motion.p>

        {/* Subtitle */}
        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            bounce: 0.3,
            delay: 0.7,
          }}
          className="font-accent text-xl md:text-2xl text-[#FFF8E7] italic max-w-2xl mx-auto mb-12 opacity-90"
        >
          For ten thousand years, one vegetable has sustained empires, toppled
          monarchies, and fed the dreams of billions.
        </motion.p>

        {/* CTA Button */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{
            type: 'spring',
            bounce: 0.3,
            delay: 0.9,
          }}
        >
          <motion.button
            className="btn-potato"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>EMBRACE THE SPUD</span>
            <span className="text-2xl">🥔</span>
          </motion.button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center text-[#D4A849]"
          >
            <span className="font-heading text-sm tracking-widest mb-2">
              SCROLL
            </span>
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

function MarqueeBanner() {
  const items = [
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
  ]

  return (
    <div className="relative py-4 bg-[#D4A849] overflow-hidden">
      <div className="absolute inset-0 diagonal-stripe opacity-10" />
      <div className="flex animate-marquee whitespace-nowrap">
        {[...items, ...items].map((item, i) => (
          <span
            key={i}
            className="font-display text-2xl md:text-3xl text-[#2A1A0A] mx-8"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

function HistorySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const timeline = [
    {
      year: '8000 BCE',
      event: 'Potatoes first domesticated in the Peruvian Andes',
      icon: '🏔️',
    },
    {
      year: '1532',
      event: 'Spanish conquistadors discover the potato',
      icon: '⛵',
    },
    {
      year: '1600s',
      event: 'Potato spreads across Europe despite initial suspicion',
      icon: '🌍',
    },
    {
      year: '1774',
      event: 'Frederick the Great orders Prussian peasants to plant potatoes',
      icon: '👑',
    },
    {
      year: '1845',
      event: 'Irish Potato Famine changes history forever',
      icon: '📜',
    },
    {
      year: 'TODAY',
      event:
        '4th most important crop globally. 1.5 billion people depend on it.',
      icon: '🌟',
    },
  ]

  return (
    <section className="py-24 md:py-32 px-4 bg-[#3D2914] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-5">
        <div className="text-[20rem] leading-none">🥔</div>
      </div>

      <div className="max-w-6xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl text-[#D4A849] mb-4">
            THE SACRED HISTORY
          </h2>
          <p className="font-accent text-xl text-[#F5DEB3] italic">
            Ten millennia of quiet revolution
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-[#D4A849] via-[#8B6914] to-[#D4A849] transform md:-translate-x-1/2" />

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
  item: { year: string; event: string; icon: string }
  index: number
  isEven: boolean
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{
        type: 'spring',
        bounce: 0.3,
        delay: index * 0.1,
      }}
      className={`relative flex items-center mb-12 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-row`}
    >
      {/* Content */}
      <div
        className={`ml-12 md:ml-0 md:w-5/12 ${isEven ? 'md:pr-12 md:text-right' : 'md:pl-12 md:text-left'}`}
      >
        <div className="card-earth p-6 rounded-lg">
          <span className="text-4xl mb-3 block">{item.icon}</span>
          <span className="font-display text-3xl text-[#D4A849] block mb-2">
            {item.year}
          </span>
          <p className="font-body text-[#FFF8E7]">{item.event}</p>
        </div>
      </div>

      {/* Center dot */}
      <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-8 h-8 bg-[#D4A849] rounded-full border-4 border-[#3D2914] z-10 flex items-center justify-center">
        <span className="text-sm">🥔</span>
      </div>

      {/* Spacer for desktop */}
      <div className="hidden md:block md:w-5/12" />
    </motion.div>
  )
}

function StatsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const stats = [
    { number: '4000+', label: 'Potato Varieties', suffix: '' },
    { number: '376', label: 'Million Tonnes Annually', suffix: 'M' },
    { number: '1.5', label: 'Billion People Fed', suffix: 'B' },
    { number: '10000', label: 'Years of Cultivation', suffix: '+' },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 px-4 relative overflow-hidden"
      style={{
        background: `
          linear-gradient(135deg, #2A1A0A 0%, #5C4033 50%, #2A1A0A 100%)
        `,
      }}
    >
      {/* Decorative radial */}
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at center, rgba(212, 168, 73, 0.2) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="font-display text-5xl md:text-7xl text-center text-[#D4A849] mb-4"
        >
          STATISTICS OF GLORY
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3, delay: 0.1 }}
          className="font-accent text-xl text-[#F5DEB3] italic text-center mb-16"
        >
          Numbers that speak louder than words
        </motion.p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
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
  stat: { number: string; label: string; suffix: string }
  index: number
  isInView: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{
        type: 'spring',
        bounce: 0.4,
        delay: index * 0.15,
      }}
      whileHover={{ scale: 1.05, y: -5 }}
      className="text-center p-8 rounded-2xl relative group cursor-default"
      style={{
        background:
          'linear-gradient(145deg, rgba(92, 64, 51, 0.8) 0%, rgba(61, 41, 20, 0.9) 100%)',
        border: '2px solid rgba(212, 168, 73, 0.3)',
      }}
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background:
            'radial-gradient(circle at center, rgba(212, 168, 73, 0.15) 0%, transparent 70%)',
        }}
      />

      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{
          type: 'spring',
          bounce: 0.5,
          delay: index * 0.15 + 0.3,
        }}
        className="text-5xl mb-4"
      >
        🥔
      </motion.div>

      <div className="font-display text-4xl md:text-5xl text-[#D4A849] mb-2 relative z-10">
        {stat.number}
      </div>
      <div className="font-heading text-sm md:text-base text-[#F5DEB3] tracking-wider uppercase relative z-10">
        {stat.label}
      </div>
    </motion.div>
  )
}

function CreedSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 px-4 bg-[#2A1A0A] relative overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5 halftone" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-5xl md:text-7xl text-[#D4A849] mb-4">
            THE POTATO CREED
          </h2>
          <div className="divider-potato justify-center">
            <span>🥔</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ type: 'spring', bounce: 0.2, delay: 0.2 }}
          className="paper-texture p-8 md:p-12 rounded-lg text-[#3D2914] relative"
          style={{
            boxShadow:
              '0 20px 60px rgba(0, 0, 0, 0.5), inset 0 0 100px rgba(139, 105, 20, 0.1)',
          }}
        >
          {/* Decorative corner flourishes */}
          <div className="absolute top-4 left-4 text-4xl opacity-30">❧</div>
          <div className="absolute top-4 right-4 text-4xl opacity-30 scale-x-[-1]">
            ❧
          </div>
          <div className="absolute bottom-4 left-4 text-4xl opacity-30 scale-y-[-1]">
            ❧
          </div>
          <div className="absolute bottom-4 right-4 text-4xl opacity-30 scale-[-1]">
            ❧
          </div>

          <div className="font-accent text-xl md:text-2xl leading-relaxed space-y-6 text-center">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.4 }}
            >
              <span className="text-4xl font-bold">I</span> believe in the
              Potato,
              <br />
              the humble tuber underground,
              <br />
              silent guardian of the starving,
              <br />
              friend to peasant and king alike.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.6 }}
            >
              I believe in its <em>versatility</em>—
              <br />
              mashed, fried, baked, or boiled,
              <br />
              in soup, in salad, in spirit distilled,
              <br />
              it transforms and transcends.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.8 }}
            >
              I believe in its <em>resilience</em>—
              <br />
              thriving where wheat fails,
              <br />
              growing in soil too poor for others,
              <br />
              asking little, giving much.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.0 }}
              className="text-2xl md:text-3xl font-bold pt-4"
            >
              The Potato is the People's Vegetable.
              <br />
              And the People shall not go hungry.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{
              type: 'spring',
              bounce: 0.5,
              delay: 1.2,
            }}
            className="flex justify-center mt-8"
          >
            <span className="text-6xl">🥔</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

function VarietiesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const varieties = [
    {
      name: 'RUSSET BURBANK',
      description: "The workhorse. King of French fries. Idaho's golden child.",
      color: '#8B6914',
      origin: 'USA',
    },
    {
      name: 'YUKON GOLD',
      description: 'Buttery flesh, golden soul. The luxury of the common folk.',
      color: '#DAA520',
      origin: 'Canada',
    },
    {
      name: 'PURPLE MAJESTY',
      description:
        'Antioxidant royalty. The rebel potato. Unapologetically vibrant.',
      color: '#4B0082',
      origin: 'Colorado',
    },
    {
      name: 'FINGERLING',
      description: "Elegant. Petite. The gourmet's secret weapon.",
      color: '#DEB887',
      origin: 'Europe',
    },
    {
      name: 'KENNEBEC',
      description: 'Chip perfection. Crispy destiny incarnate.',
      color: '#F5DEB3',
      origin: 'Maine',
    },
    {
      name: 'PAPA NEGRA',
      description: 'Ancient Peruvian heritage. Dark skin, profound soul.',
      color: '#2F1810',
      origin: 'Peru',
    },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 px-4 relative overflow-hidden"
      style={{
        background: 'linear-gradient(180deg, #3D2914 0%, #2A1A0A 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl text-[#D4A849] mb-4">
            VARIETIES OF EXCELLENCE
          </h2>
          <p className="font-accent text-xl text-[#F5DEB3] italic">
            4,000+ varieties. Infinite possibilities.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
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
  variety: { name: string; description: string; color: string; origin: string }
  index: number
  isInView: boolean
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotateX: -15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{
        type: 'spring',
        bounce: 0.3,
        delay: index * 0.1,
      }}
      whileHover={{
        y: -10,
        transition: { type: 'spring', bounce: 0.4 },
      }}
      className="group relative"
    >
      <div
        className="p-8 rounded-xl h-full relative overflow-hidden cursor-default"
        style={{
          background: `linear-gradient(145deg, ${variety.color}22 0%, #2A1A0A 100%)`,
          border: `2px solid ${variety.color}44`,
        }}
      >
        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at center, ${variety.color}33 0%, transparent 70%)`,
          }}
        />

        {/* Color indicator */}
        <div
          className="w-16 h-16 rounded-full mb-6 relative z-10 flex items-center justify-center text-3xl"
          style={{
            background: variety.color,
            boxShadow: `0 4px 20px ${variety.color}66`,
          }}
        >
          🥔
        </div>

        <div className="relative z-10">
          <span className="font-heading text-xs text-[#D4A849] tracking-widest">
            {variety.origin}
          </span>
          <h3 className="font-display text-2xl md:text-3xl text-[#F5DEB3] mb-3 mt-1">
            {variety.name}
          </h3>
          <p className="font-body text-[#FFF8E7] opacity-80 leading-relaxed">
            {variety.description}
          </p>
        </div>

        {/* Bottom accent line */}
        <div
          className="absolute bottom-0 left-0 right-0 h-1 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"
          style={{ background: variety.color }}
        />
      </div>
    </motion.div>
  )
}

function TestimonialsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const testimonials = [
    {
      quote:
        'What I say is that, if a man really likes potatoes, he must be a pretty decent sort of fellow.',
      author: 'A.A. Milne',
      title: 'Author of Winnie-the-Pooh',
    },
    {
      quote:
        'I appreciate the potato only as a protection against famine, except for that, I know of nothing more eminently tasteless.',
      author: 'Jean Anthelme Brillat-Savarin',
      title: '(He was wrong)',
      note: true,
    },
    {
      quote: 'Let the sky rain potatoes.',
      author: 'William Shakespeare',
      title: 'The Merry Wives of Windsor',
    },
  ]

  return (
    <section
      ref={ref}
      className="py-24 md:py-32 px-4 bg-[#2A1A0A] relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[40rem] opacity-[0.02] select-none pointer-events-none">
          🥔
        </div>
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3 }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-5xl md:text-7xl text-[#D4A849] mb-4">
            WORDS OF THE ENLIGHTENED
          </h2>
          <p className="font-accent text-xl text-[#F5DEB3] italic">
            Those who understood the truth
          </p>
        </motion.div>

        <div className="space-y-12">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{
                type: 'spring',
                bounce: 0.3,
                delay: index * 0.2,
              }}
            >
              <div className="quote-block rounded-lg">
                <p className="relative z-10 text-[#FFF8E7]">
                  {testimonial.quote}
                </p>
                <div className="mt-6 flex items-center gap-4">
                  <span className="text-3xl">🥔</span>
                  <div>
                    <div className="font-heading text-[#D4A849] text-lg">
                      {testimonial.author}
                    </div>
                    <div
                      className={`font-body text-sm ${testimonial.note ? 'text-[#9B2335] italic' : 'text-[#F5DEB3] opacity-70'}`}
                    >
                      {testimonial.title}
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

function CTASection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      ref={ref}
      className="py-24 md:py-40 px-4 relative overflow-hidden"
      style={{
        background: `
          radial-gradient(ellipse at center, rgba(212, 168, 73, 0.2) 0%, transparent 50%),
          linear-gradient(180deg, #3D2914 0%, #2A1A0A 50%, #3D2914 100%)
        `,
      }}
    >
      {/* Animated background potatoes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-6xl opacity-10"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 10, 0],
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

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{
            type: 'spring',
            bounce: 0.5,
            duration: 0.8,
          }}
          className="mb-8"
        >
          <span className="potato-icon-xl animate-pulse-glow inline-block">
            🥔
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3, delay: 0.2 }}
          className="font-display text-5xl md:text-7xl lg:text-8xl text-[#D4A849] mb-6 text-shadow-dramatic"
        >
          JOIN THE MOVEMENT
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3, delay: 0.4 }}
          className="font-accent text-2xl md:text-3xl text-[#F5DEB3] italic mb-12"
        >
          Today you learned the truth.
          <br />
          Tomorrow you spread the word.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ type: 'spring', bounce: 0.3, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            className="btn-potato"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>PLEDGE ALLEGIANCE</span>
            <span className="text-2xl">🥔</span>
          </motion.button>

          <motion.button
            className="btn-potato"
            style={{
              background: 'transparent',
              border: '3px solid #D4A849',
              color: '#D4A849',
            }}
            whileHover={{
              scale: 1.05,
              background: 'rgba(212, 168, 73, 0.1)',
            }}
            whileTap={{ scale: 0.98 }}
          >
            <span>SHARE THE GOSPEL</span>
            <span className="text-2xl">📢</span>
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 1 }}
          className="mt-16"
        >
          <div className="propaganda-stamp inline-block">POTATO APPROVED</div>
        </motion.div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="py-12 px-4 bg-[#1A0F05] border-t-2 border-[#8B6914]">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-4">
            <span className="text-5xl">🥔</span>
            <div>
              <div className="font-display text-2xl text-[#D4A849]">
                THE POTATO
              </div>
              <div className="font-heading text-sm text-[#F5DEB3] tracking-widest">
                EST. 8000 BCE
              </div>
            </div>
          </div>

          <div className="font-accent text-[#FFF8E7] text-center md:text-right">
            <p className="italic opacity-80">
              "From the earth we rise, to the earth we return,
            </p>
            <p className="italic opacity-80">but the potato endures."</p>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#3D2914] text-center">
          <p className="font-body text-sm text-[#8B6914]">
            A tribute to Solanum tuberosum — the tuber that changed the world.
          </p>
          <p className="font-body text-xs text-[#5C4033] mt-2">
            This site is powered by potato energy and pure admiration.
          </p>
        </div>
      </div>
    </footer>
  )
}
