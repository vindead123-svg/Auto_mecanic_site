import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function ServiceModal({ service, onClose, onBook }) {
  useEffect(() => {
    if (!service) return
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [service, onClose])

  return (
    <AnimatePresence>
      {service && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Modal */}
          <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 40, scale: 0.97 }}
              transition={{ type: 'spring', damping: 30, stiffness: 340 }}
              className="relative bg-card border border-border rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg max-h-[92vh] sm:max-h-[85vh] overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              {/* Service image */}
              <div className="relative h-40 sm:h-48 overflow-hidden rounded-t-3xl sm:rounded-t-3xl shrink-0">
                <img
                  src={service.image}
                  alt={service.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                <span className="absolute top-4 left-4 text-3xl">{service.icon}</span>
                <span className="absolute top-4 right-4 bg-accent/90 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                  {service.time}
                </span>

                {/* Close button */}
                <button
                  onClick={onClose}
                  className="absolute bottom-3 right-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 border border-white/20 flex items-center justify-center text-white transition-colors"
                >
                  ✕
                </button>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Title + starting price */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h2 className="text-xl font-bold text-white leading-tight">{service.name}</h2>
                  <span className="text-accent font-bold text-lg shrink-0">от {service.price.toLocaleString('ru')} ₽</span>
                </div>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{service.details || service.description}</p>

                {/* Price list */}
                {service.priceList && service.priceList.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-sm font-semibold text-accent uppercase tracking-widest mb-3">Прайс-лист</h3>
                    <div className="flex flex-col divide-y divide-border">
                      {service.priceList.map((item, i) => (
                        <div key={i} className="flex items-center justify-between py-2.5 gap-4">
                          <span className="text-gray-300 text-sm">{item.label}</span>
                          <span className="text-white font-semibold text-sm shrink-0">{item.price}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-gray-600 text-xs mt-3">* Цена включает стоимость работы. Запчасти — по фактической стоимости, согласуется до начала ремонта.</p>
                  </div>
                )}

                {/* Guarantee note */}
                <div className="flex items-start gap-3 bg-accent/8 border border-accent/20 rounded-2xl px-4 py-3 mb-6">
                  <span className="text-xl shrink-0">🛡️</span>
                  <p className="text-gray-300 text-xs leading-relaxed">
                    Гарантия на все виды работ. Цена фиксируется до начала ремонта — никаких сюрпризов при выдаче.
                  </p>
                </div>

                {/* CTA */}
                <button
                  onClick={() => { onClose(); onBook() }}
                  className="w-full bg-accent hover:bg-accent-dark text-white font-bold text-base py-4 rounded-2xl transition-colors flex items-center justify-center gap-2"
                >
                  <span>Записаться на {service.name.toLowerCase()}</span>
                  <span>→</span>
                </button>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}
