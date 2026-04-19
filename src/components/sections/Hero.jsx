import { motion } from 'framer-motion'

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.25 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
  },
}

const TRUST_TRIGGERS = [
  { icon: '🛡️', text: 'Гарантия на все работы' },
  { icon: '📹', text: 'Видеоотчёт мастера' },
  { icon: '💰', text: 'Цена фиксируется до работ' },
  { icon: '⭐', text: 'Рейтинг 4.9 на Яндексе' },
  { icon: '🚙', text: 'Заберём и привезём авто' },
]

export default function Hero({ onBooking }) {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Video background */}
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        poster="/assets/hero-bg.webp"
      >
        <source src="/assets/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/75 via-black/55 to-[#0A0A0B]" />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black/50 via-black/20 to-transparent" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-24 md:pt-36 md:pb-32">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl"
        >
          {/* Pill label */}
          <motion.div variants={itemVariants} className="mb-7">
            <span className="inline-flex items-center gap-2 bg-accent/10 border border-accent/30 text-accent text-xs font-semibold px-4 py-2 rounded-full tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
              Автосервис · Москва, Варшавское ш., 122А
            </span>
          </motion.div>

          {/* Headline — large */}
          <motion.h1
            variants={itemVariants}
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.0] tracking-tight mb-6"
          >
            <span className="text-white">Ремонт без</span>
            <br />
            <span className="text-gradient">переплат</span>
            <br />
            <span className="text-white">и обмана</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-gray-300 text-xl sm:text-2xl font-medium mb-10 max-w-2xl leading-relaxed"
          >
            Ремонт и обслуживание любого автомобиля в Москве.
            Фиксированная цена, видеодефектовка, гарантия на работы и запчасти.
          </motion.p>

          {/* Trust triggers — horizontal scroll on mobile */}
          <motion.div
            variants={itemVariants}
            className="flex gap-3 overflow-x-auto pb-2 mb-12 snap-x"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {TRUST_TRIGGERS.map((t) => (
              <div
                key={t.text}
                className="flex items-center gap-2 bg-white/8 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2.5 whitespace-nowrap snap-start shrink-0"
              >
                <span className="text-base">{t.icon}</span>
                <span className="text-white text-sm font-medium">{t.text}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(168,85,247,0.55)' }}
              whileTap={{ scale: 0.97 }}
              onClick={onBooking}
              className="w-full sm:w-auto bg-accent hover:bg-accent-dark text-white font-bold text-lg px-10 py-5 rounded-2xl transition-colors duration-200 flex items-center justify-center gap-2"
            >
              <span>Записаться на сервис</span>
              <span>→</span>
            </motion.button>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              href="#services"
              className="w-full sm:w-auto bg-white/8 hover:bg-white/13 backdrop-blur-sm border border-white/20 text-white font-semibold text-lg px-10 py-5 rounded-2xl transition-colors duration-200 flex items-center justify-center gap-2"
            >
              Смотреть услуги и цены
            </motion.a>
          </motion.div>

          {/* Bottom scroll hint */}
          <motion.a
            variants={itemVariants}
            href="#services"
            className="mt-14 inline-flex items-center gap-2 text-gray-500 hover:text-gray-300 text-sm transition-colors"
          >
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="text-accent text-base"
            >
              ↓
            </motion.span>
            Все услуги и цены
          </motion.a>
        </motion.div>
      </div>
    </section>
  )
}
