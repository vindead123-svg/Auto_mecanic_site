import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValue, animate, useTransform } from 'framer-motion'

function CounterStat({ to, suffix = '', label, duration = 2 }) {
  const count = useMotionValue(0)
  const rounded = useTransform(count, v => Math.round(v).toLocaleString('ru'))
  const ref = useRef(null)
  const [started, setStarted] = useState(false)

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting && !started) setStarted(true) },
      { threshold: 0.5 }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [started])

  useEffect(() => {
    if (started) animate(count, to, { duration, ease: 'easeOut' })
  }, [started, to, duration, count])

  return (
    <div ref={ref} className="text-center relative">
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-32 h-32 bg-accent/8 rounded-full blur-2xl" />
      </div>
      <div className="relative z-10">
        <div className="flex items-end justify-center gap-1">
          <motion.span className="text-5xl sm:text-6xl font-extrabold text-accent tabular-nums">
            {rounded}
          </motion.span>
          <span className="text-3xl font-bold text-accent mb-1">{suffix}</span>
        </div>
        <p className="text-gray-400 text-sm font-medium mt-2">{label}</p>
      </div>
    </div>
  )
}

const GUARANTEES = [
  {
    icon: '🛡️',
    title: 'Гарантия на все виды работ',
    desc: 'Письменная гарантия на каждый выполненный вид работ. Обнаружили проблему после ремонта — устраняем за наш счёт.',
  },
  {
    icon: '🔩',
    title: 'Только надёжные поставщики',
    desc: 'Работаем с проверенными поставщиками запчастей. Все детали с артикулами — вы знаете, что стоит в вашем авто.',
  },
  {
    icon: '🔄',
    title: 'Бесплатное устранение по гарантии',
    desc: 'Выявили дефект после ремонта? Устраняем без очередей и лишних вопросов — это наша ответственность.',
  },
  {
    icon: '🧾',
    title: 'Прозрачная документация',
    desc: 'Все установленные запчасти с артикулами фиксируются в заказ-наряде. Полная прозрачность — без скрытых замен.',
  },
]

export default function Guarantees({ onBook }) {
  return (
    <section id="guarantees" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-3"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">Гарантии</span>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-14"
        >
          Уверены в каждой <span className="text-gradient">детали</span>
        </motion.h2>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 mb-20 bg-card border border-border rounded-3xl p-8 sm:p-10"
        >
          <CounterStat to={2} suffix=" г." label="гарантия на работы" duration={0.8} />
          <CounterStat to={500} suffix="+" label="довольных клиентов" />
          <CounterStat to={13} suffix="+" label="лет на рынке" duration={1} />
          <CounterStat to={4} suffix=".9" label="рейтинг Яндекс" duration={0.8} />
        </motion.div>

        {/* Two columns: photo + guarantees list */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Brembo photo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-3xl overflow-hidden aspect-[4/3]"
          >
            <img
              src="/assets/brembo-caliper.webp"
              alt="Качественные запчасти"
              className="w-full h-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-5 right-5">
              <p className="text-white font-bold text-lg">Проверенные запчасти</p>
              <p className="text-gray-300 text-sm mt-1">Работаем только с надёжными поставщиками. Гарантия на все запчасти и работы.</p>
            </div>
          </motion.div>

          {/* Guarantee cards */}
          <div className="flex flex-col gap-4">
            {GUARANTEES.map((g, i) => (
              <motion.div
                key={g.title}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="flex gap-4 bg-card border border-border rounded-2xl p-5 hover:border-accent/40 transition-colors"
              >
                <span className="text-2xl shrink-0 mt-0.5">{g.icon}</span>
                <div>
                  <p className="font-semibold text-white text-sm">{g.title}</p>
                  <p className="text-gray-500 text-sm mt-1 leading-relaxed">{g.desc}</p>
                </div>
              </motion.div>
            ))}

            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onBook}
              className="w-full mt-2 bg-accent hover:bg-accent-dark text-white font-bold py-4 rounded-2xl transition-colors"
            >
              Получить консультацию →
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}
