import { motion } from 'framer-motion'
import { TEAM } from '../../utils/constants'

const ALL_BRANDS = [
  'BMW', 'Mercedes-Benz', 'Audi', 'Volkswagen', 'Porsche',
  'Toyota', 'Lexus', 'Kia', 'Hyundai', 'Nissan',
  'Mazda', 'Mitsubishi', 'Subaru', 'Honda', 'Skoda',
  'Volvo', 'Land Rover', 'Jeep', 'Ford', 'Lada',
  'Dodge', 'Chevrolet', 'Renault', 'Peugeot', 'Opel',
]

const AMENITIES = [
  { icon: '☕', label: 'Кофе и вода' },
  { icon: '📶', label: 'Быстрый Wi-Fi' },
  { icon: '🎮', label: 'PS5' },
  { icon: '🛋️', label: 'Удобный диван' },
  { icon: '📺', label: 'Smart TV' },
  { icon: '🔌', label: 'Розетки / USB' },
]

function MemberCard({ member, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.7, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="bg-card border border-border rounded-3xl overflow-hidden flex flex-col sm:flex-row gap-0 group"
    >
      {/* Photo */}
      <div className="relative w-full sm:w-48 shrink-0 overflow-hidden" style={{ minHeight: '240px' }}>
        <img
          src={member.image}
          alt={member.name}
          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-700"
          style={{ minHeight: '240px' }}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-card/30 sm:block hidden" />
        <div className="absolute inset-0 bg-gradient-to-t from-card/60 to-transparent sm:hidden" />

        {/* Since badge */}
        <div className="absolute top-4 left-4 bg-accent/90 backdrop-blur-sm text-white text-xs font-bold px-3 py-1.5 rounded-full">
          с {member.since}
        </div>
      </div>

      {/* Info */}
      <div className="p-6 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="text-2xl font-bold text-white">{member.name}</h3>
          <p className="text-accent text-sm font-semibold mt-0.5">{member.role}</p>
          {member.prev && (
            <span className="inline-block mt-1.5 text-xs bg-white/8 border border-white/10 text-gray-400 px-2.5 py-1 rounded-full">
              {member.prev}
            </span>
          )}
        </div>

        <p className="text-gray-400 text-sm leading-relaxed flex-1">{member.bio}</p>

        <div className="flex items-center gap-2 text-sm text-gray-400 pt-1">
          <span className="text-accent">⏱</span>
          <span>Опыт: <span className="text-white font-semibold">{member.experience}</span></span>
        </div>

        {/* Specialization chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {member.specialization.map(brand => (
            <span key={brand} className="bg-bg border border-border text-gray-400 text-xs px-2.5 py-1 rounded-full font-medium">
              {brand}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function Team({ onBook }) {
  return (
    <section id="team" className="py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-3"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">Наша команда</span>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Люди, которым <span className="text-gradient">доверяют</span>
          </h2>
          <p className="text-gray-400 text-sm max-w-xs sm:text-right">
            Каждый мастер — узкий специалист<br />с реальным опытом в официальных дилерских центрах.
          </p>
        </motion.div>

        {/* Team cards */}
        <div className="flex flex-col gap-5 mb-16">
          {TEAM.map((member, i) => (
            <MemberCard key={member.id} member={member} index={i} />
          ))}
        </div>

        {/* ANY BRAND BLOCK */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.8 }}
          className="bg-gradient-to-br from-accent/10 to-card border border-accent/20 rounded-3xl p-6 sm:p-10 mb-10 relative overflow-hidden"
        >
          <div className="absolute -top-16 -right-16 w-64 h-64 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10">
            <span className="text-accent text-sm font-semibold uppercase tracking-widest mb-4 block">Без ограничений</span>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-3">
              Работаем с любыми марками<br />
              <span className="text-gradient">и любой сложностью</span>
            </h3>
            <p className="text-gray-400 text-sm sm:text-base max-w-xl mb-8 leading-relaxed">
              От плановой замены масла до капитального ремонта двигателя —
              берёмся за любые задачи. Нет марки, которую мы не обслуживаем.
              Нет сложности, которая нас пугает.
            </p>

            {/* Brands ticker */}
            <div className="flex flex-wrap gap-2 mb-8">
              {ALL_BRANDS.map((brand, i) => (
                <motion.span
                  key={brand}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.025, duration: 0.3 }}
                  className="bg-bg/60 border border-border hover:border-accent/40 text-gray-300 text-sm px-3 py-1.5 rounded-full font-medium transition-colors cursor-default"
                >
                  {brand}
                </motion.span>
              ))}
              <span className="bg-accent/15 border border-accent/30 text-accent text-sm px-3 py-1.5 rounded-full font-semibold">
                + любая другая
              </span>
            </div>

            {/* Complexity levels */}
            <div className="grid sm:grid-cols-3 gap-4 mb-8">
              {[
                { level: 'Базовый', icon: '🔧', examples: 'ТО, масло, тормоза, сезонка', color: 'text-green-400', bg: 'bg-green-400/10 border-green-400/20' },
                { level: 'Средний', icon: '⚙️', examples: 'Подвеска, электрика, кондиционер', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/20' },
                { level: 'Любая сложность', icon: '🏆', examples: 'Капиталка, АКПП, кузов, чип-тюнинг', color: 'text-accent', bg: 'bg-accent/10 border-accent/20' },
              ].map((item) => (
                <div key={item.level} className={`${item.bg} border rounded-2xl p-4`}>
                  <span className="text-2xl mb-2 block">{item.icon}</span>
                  <p className={`font-bold text-sm ${item.color} mb-1`}>{item.level}</p>
                  <p className="text-gray-500 text-xs leading-relaxed">{item.examples}</p>
                </div>
              ))}
            </div>

            <button
              onClick={onBook}
              className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-2xl transition-colors"
            >
              Записать свой автомобиль →
            </button>
          </div>
        </motion.div>

        {/* Waiting zone */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="bg-card border border-border rounded-3xl p-6 sm:p-10 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-48 h-48 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10">
            <div className="flex flex-col lg:flex-row lg:items-center gap-8">
              <div className="flex-1">
                <span className="text-accent text-sm font-semibold uppercase tracking-widest mb-3 block">Зона ожидания</span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">Ждать приятно, не только быстро</h3>
                <p className="text-gray-400 text-sm leading-relaxed max-w-md">
                  Пока ремонтируем ваш автомобиль — вы отдыхаете в комфортной зоне. Закрываем страх «убить день» на сервисе.
                </p>
              </div>
              <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6 gap-4">
                {AMENITIES.map((a, i) => (
                  <motion.div
                    key={a.label}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                    className="flex flex-col items-center gap-1.5"
                  >
                    <div className="w-12 h-12 rounded-2xl bg-bg border border-border flex items-center justify-center text-2xl">
                      {a.icon}
                    </div>
                    <span className="text-xs text-gray-500 text-center leading-tight">{a.label}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
