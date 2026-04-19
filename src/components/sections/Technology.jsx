import { motion } from 'framer-motion'

const PHOTOS = [
  { src: '/assets/service-floor.webp', alt: 'Просторная рабочая зона', span: 'col-span-2 row-span-2' },
  { src: '/assets/underside.webp', alt: 'Диагностика подвески', span: '' },
  { src: '/assets/suspension.webp', alt: 'Суппорт Brembo — точная установка', span: '' },
  { src: '/assets/bmw-lifts.webp', alt: 'Несколько авто одновременно', span: '' },
  { src: '/assets/engine-bay.webp', alt: 'Сложный капитальный ремонт', span: '' },
]

const USPS = [
  {
    pro: { icon: '💻', text: 'Оригинальные сканеры: Autel, Bosch, Launch' },
    con: 'Китайский ELM327 за 500₽',
  },
  {
    pro: { icon: '📐', text: 'Стенд развал-схождения 3D' },
    con: 'Визуальная «на глаз»',
  },
  {
    pro: { icon: '🏭', text: 'Лицензированное ПО производителя' },
    con: 'Пиратские прошивки' },
  {
    pro: { icon: '🔩', text: 'Оригинальные и сертифицированные запчасти' },
    con: 'Неизвестный «аналог»',
  },
  {
    pro: { icon: '📋', text: 'Письменная гарантия на работы' },
    con: 'Никаких документов' },
  {
    pro: { icon: '🎥', text: 'Видеодефектовка в WhatsApp' },
    con: 'Узнаёте по факту' },
]

const EQUIPMENT = [
  { name: 'Подъёмники Ferrum', desc: 'Профессиональные 4-стоечные подъёмники грузоподъёмностью 4 т', icon: '⬆️' },
  { name: 'Диагностика Autel', desc: 'Оригинальный мультимарочный сканер, включая скрытые параметры', icon: '🔍' },
  { name: 'Стенд развал 3D', desc: 'Компьютерный стенд Hunter с точностью ±0.01°', icon: '📐' },
  { name: 'Климат-камера', desc: 'Обслуживание кондиционеров: заправка, поиск утечек', icon: '❄️' },
]

export default function Technology() {
  return (
    <section id="technology" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-3"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">Оборудование</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Точность <span className="text-gradient">дилерского центра</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-sm lg:text-right">
            Инвестиции в оборудование — это инвестиции в вашу безопасность.
          </p>
        </motion.div>

        {/* Photo grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 mb-16 auto-rows-[200px]">
          {PHOTOS.map((photo, i) => (
            <motion.div
              key={photo.src}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className={`rounded-2xl overflow-hidden relative group ${i === 0 ? 'col-span-2 row-span-2' : ''}`}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                <span className="text-white text-xs font-medium">{photo.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Equipment list */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-16"
        >
          {EQUIPMENT.map((eq, i) => (
            <motion.div
              key={eq.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="bg-card border border-border rounded-2xl p-5"
            >
              <span className="text-3xl mb-3 block">{eq.icon}</span>
              <p className="font-semibold text-white text-sm mb-1">{eq.name}</p>
              <p className="text-gray-500 text-xs leading-relaxed">{eq.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* USP comparison */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-6">
            DUO Technics vs гаражный мастер
          </h3>
          <div className="rounded-2xl border border-border overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-2 bg-card/80 border-b border-border">
              <div className="px-5 py-3 text-sm font-bold text-accent uppercase tracking-wide">DUO Technics</div>
              <div className="px-5 py-3 text-sm font-bold text-gray-600 uppercase tracking-wide border-l border-border">Гараж / «мимо»</div>
            </div>
            {USPS.map((row, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={`grid grid-cols-2 ${i % 2 === 0 ? 'bg-bg/30' : 'bg-card/30'} border-b border-border/50 last:border-0`}
              >
                <div className="px-5 py-3.5 flex items-center gap-2 text-sm text-white">
                  <span className="text-accent text-base shrink-0">✓</span>
                  <span className="font-medium">{row.pro.text}</span>
                </div>
                <div className="px-5 py-3.5 flex items-center gap-2 text-sm text-gray-600 border-l border-border">
                  <span className="text-red-500/70 text-base shrink-0">✕</span>
                  <span>{row.con}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
