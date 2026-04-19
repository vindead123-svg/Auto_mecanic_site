import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { SERVICES, SYMPTOMS } from '../../utils/constants'
import ServiceModal from '../modals/ServiceModal'

const CATEGORIES = [
  { id: 'all', label: 'Все услуги' },
  { id: 'maintenance', label: 'Обслуживание' },
  { id: 'repair', label: 'Ремонт' },
  { id: 'diagnostics', label: 'Диагностика' },
  { id: 'other', label: 'Прочее' },
]

const SERVICE_CATEGORIES = {
  to: 'maintenance',
  diag: 'diagnostics',
  engine: 'repair',
  suspension: 'repair',
  transmission: 'repair',
  tire: 'maintenance',
  detailing: 'other',
  cleaning: 'other',
  presale: 'other',
  concierge: 'other',
}

function ServiceCard({ service, onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ borderColor: '#A855F7', boxShadow: '0 0 28px rgba(168,85,247,0.18)' }}
      onClick={() => onOpen(service)}
      className="bg-card border border-border rounded-2xl overflow-hidden flex flex-col cursor-pointer transition-colors duration-200 group"
    >
      {/* Image */}
      <div className="relative h-40 overflow-hidden">
        <img
          src={service.image}
          alt={service.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
        <span className="absolute top-3 right-3 text-2xl">{service.icon}</span>
        <span className="absolute bottom-2 left-3 text-xs font-semibold bg-accent/90 text-white px-2 py-0.5 rounded-full">
          {service.time}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col gap-2 flex-1">
        <h3 className="font-semibold text-white text-sm leading-tight">{service.name}</h3>
        <p className="text-gray-500 text-xs leading-relaxed flex-1">{service.description}</p>
        <div className="flex items-center justify-between mt-2">
          <span className="text-accent font-bold text-base">от {service.price.toLocaleString('ru')} ₽</span>
          <span className="text-xs font-semibold text-white bg-white/8 group-hover:bg-accent group-hover:text-white px-3 py-1.5 rounded-full transition-colors duration-200">
            Подробнее →
          </span>
        </div>
      </div>
    </motion.div>
  )
}

function CalculatorBlock({ onBook }) {
  const [selected, setSelected] = useState([])

  const toggle = (id) => {
    setSelected(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
  }

  const recommended = selected.length > 0
    ? [...new Set(selected.flatMap(id => SYMPTOMS.find(s => s.id === id)?.services || []))]
        .map(id => SERVICES.find(s => s.id === id))
        .filter(Boolean)
    : []

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="bg-card border border-border rounded-3xl p-6 sm:p-8"
    >
      <div className="flex items-start gap-4 mb-6">
        <div className="w-10 h-10 rounded-2xl bg-accent/15 flex items-center justify-center text-xl shrink-0">🩺</div>
        <div>
          <h3 className="font-bold text-white text-lg">Рассчитать стоимость за 2 минуты</h3>
          <p className="text-gray-500 text-sm mt-0.5">Выберите симптомы — мы подберём нужные услуги</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
        {SYMPTOMS.map(s => (
          <button
            key={s.id}
            onClick={() => toggle(s.id)}
            className={`text-left px-4 py-3 rounded-xl border text-sm font-medium transition-all duration-150 ${
              selected.includes(s.id)
                ? 'border-accent bg-accent/10 text-white'
                : 'border-border bg-bg/50 text-gray-400 hover:border-accent/50 hover:text-white'
            }`}
          >
            <span className="mr-2">{selected.includes(s.id) ? '✓' : '○'}</span>
            {s.label}
          </button>
        ))}
      </div>

      <AnimatePresence>
        {selected.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border pt-5 mb-5">
              <p className="text-sm text-gray-400 mb-3">Рекомендуем проверить:</p>
              <div className="flex flex-wrap gap-2">
                {recommended.map(s => (
                  <span key={s.id} className="inline-flex items-center gap-1.5 bg-accent/10 border border-accent/20 text-accent text-xs font-semibold px-3 py-1.5 rounded-full">
                    {s.icon} {s.name} — от {s.price.toLocaleString('ru')} ₽
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        onClick={onBook}
        className="w-full bg-accent hover:bg-accent-dark text-white font-bold py-4 rounded-2xl transition-colors flex items-center justify-center gap-2"
      >
        <span>Записаться на диагностику</span>
        <span>→</span>
      </button>
    </motion.div>
  )
}

export default function Services({ onBook }) {
  const [activeCategory, setActiveCategory] = useState('all')
  const [selectedService, setSelectedService] = useState(null)

  const filtered = SERVICES.filter(s =>
    activeCategory === 'all' || SERVICE_CATEGORIES[s.id] === activeCategory
  )

  return (
    <section id="services" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-4"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">Прозрачные цены</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Никаких <span className="text-gradient">скрытых платежей</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base max-w-xs sm:text-right">
            Цена фиксируется до начала работ.<br />
            Видеоотчёт дефектовки — в WhatsApp.
          </p>
        </motion.div>

        {/* WhatsApp feature callout */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 bg-[#25D366]/8 border border-[#25D366]/20 rounded-2xl px-5 py-4 mb-10 max-w-xl"
        >
          <span className="text-3xl shrink-0">📲</span>
          <p className="text-sm text-gray-300">
            <span className="text-white font-semibold">Видеоотчёт в WhatsApp</span> — снимаем дефекты на видео и отправляем вам. Вы видите всё своими глазами до оплаты.
          </p>
        </motion.div>

        {/* Category filter */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-8" style={{ scrollbarWidth: 'none' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeCategory === cat.id
                  ? 'bg-accent text-white'
                  : 'bg-card border border-border text-gray-400 hover:text-white hover:border-accent/50'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 mb-16">
          <AnimatePresence mode="popLayout">
            {filtered.map(service => (
              <ServiceCard key={service.id} service={service} onOpen={setSelectedService} />
            ))}
          </AnimatePresence>
        </div>

        {/* Calculator */}
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <CalculatorBlock onBook={onBook} />

          {/* Right: why clients return */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-5"
          >
            <h3 className="text-xl sm:text-2xl font-bold text-white">Почему клиенты возвращаются</h3>
            {[
              { icon: '📋', title: 'Смета до начала работ', desc: 'Цена фиксируется письменно. Никаких сюрпризов при выдаче.' },
              { icon: '🎥', title: 'Видеодефектовка', desc: 'Снимаем видео дефектов и отправляем в WhatsApp. Вы одобряете каждый этап.' },
              { icon: '🛡️', title: 'Гарантия на работы и запчасти', desc: 'Письменная гарантия на каждый вид работ и установленные запчасти.' },
              { icon: '🚙', title: 'Заберём и привезём ваш авто', desc: 'Не можете приехать сами? Организуем эвакуацию и доставку от вас домой.' },
            ].map(item => (
              <div key={item.title} className="flex gap-4 items-start">
                <span className="text-2xl shrink-0 mt-0.5">{item.icon}</span>
                <div>
                  <p className="font-semibold text-white text-sm">{item.title}</p>
                  <p className="text-gray-500 text-sm mt-0.5">{item.desc}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Service modal */}
      <ServiceModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
        onBook={onBook}
      />
    </section>
  )
}
