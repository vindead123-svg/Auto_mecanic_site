import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CAR_BRANDS, COMPANY } from '../../utils/constants'
import { applyPhoneMask, isPhoneComplete } from '../../utils/phoneMask'

const TG_TOKEN = import.meta.env.VITE_TG_BOT_TOKEN
const TG_CHAT = import.meta.env.VITE_TG_CHAT_ID

export default function BookingModal({ isOpen, onClose }) {
  const [brand, setBrand] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [status, setStatus] = useState('idle') // idle | loading | success | error

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    if (isOpen) window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setBrand(''); setPhone(''); setComment(''); setStatus('idle')
      }, 300)
    }
  }, [isOpen])

  const handlePhone = (e) => {
    setPhone(applyPhoneMask(e.target.value))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isPhoneComplete(phone) || !brand) return
    setStatus('loading')

    const text = `🚗 Новая заявка с сайта!\n\nМарка: ${brand}\nТелефон: ${phone}${comment ? `\nКомментарий: ${comment}` : ''}`

    try {
      if (TG_TOKEN && TG_CHAT) {
        await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: TG_CHAT, text }),
        })
      }
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm"
          />

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.97 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            className="fixed z-50 bottom-0 left-0 right-0 sm:bottom-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:max-w-md w-full"
          >
            <div className="bg-card border border-border rounded-t-3xl sm:rounded-3xl p-6 sm:p-8 mx-0 sm:mx-4">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-6"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-4">
                    <span className="text-3xl">✓</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Заявка принята!</h3>
                  <p className="text-gray-400 text-sm mb-6">Мы свяжемся с вами в течение 15 минут</p>
                  <button
                    onClick={onClose}
                    className="w-full bg-accent text-white font-semibold py-3.5 rounded-2xl"
                  >
                    Отлично!
                  </button>
                </motion.div>
              ) : (
                <>
                  {/* Handle bar (mobile) */}
                  <div className="w-10 h-1 bg-border rounded-full mx-auto mb-5 sm:hidden" />

                  <div className="flex items-center justify-between mb-6">
                    <h2 className="text-xl font-bold text-white">Записаться на сервис</h2>
                    <button
                      onClick={onClose}
                      className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
                    >
                      ✕
                    </button>
                  </div>

                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Brand select */}
                    <div>
                      <label className="block text-sm text-gray-400 font-medium mb-2">Марка автомобиля</label>
                      <select
                        value={brand}
                        onChange={e => setBrand(e.target.value)}
                        required
                        className="w-full bg-bg border border-border text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors appearance-none"
                      >
                        <option value="" disabled>Выберите марку...</option>
                        {CAR_BRANDS.map(b => (
                          <option key={b} value={b}>{b}</option>
                        ))}
                      </select>
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-sm text-gray-400 font-medium mb-2">Ваш телефон</label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={handlePhone}
                        placeholder="+7 (___) ___-__-__"
                        required
                        className="w-full bg-bg border border-border text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors placeholder-gray-600"
                      />
                    </div>

                    {/* Comment */}
                    <div>
                      <label className="block text-sm text-gray-400 font-medium mb-2">Опишите проблему (необязательно)</label>
                      <textarea
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                        rows={2}
                        placeholder="Шум при торможении, горит чек..."
                        className="w-full bg-bg border border-border text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors placeholder-gray-600 resize-none"
                      />
                    </div>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      disabled={status === 'loading' || !brand || !isPhoneComplete(phone)}
                      className="w-full bg-accent hover:bg-accent-dark disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-2xl transition-colors mt-1"
                    >
                      {status === 'loading' ? 'Отправляем...' : 'Записаться →'}
                    </motion.button>

                    <p className="text-xs text-gray-600 text-center">
                      Нажимая кнопку, вы соглашаетесь с обработкой персональных данных
                    </p>
                  </form>

                  {/* Quick contacts */}
                  <div className="flex gap-2 mt-4">
                    <a
                      href={COMPANY.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-[#25D366]/10 border border-[#25D366]/20 text-[#25D366] text-sm font-semibold py-3 rounded-xl hover:bg-[#25D366]/20 transition-colors"
                    >
                      WA
                    </a>
                    <a
                      href={COMPANY.telegram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 bg-[#0088cc]/10 border border-[#0088cc]/20 text-[#0088cc] text-sm font-semibold py-3 rounded-xl hover:bg-[#0088cc]/20 transition-colors"
                    >
                      TG
                    </a>
                    <a
                      href={`tel:${COMPANY.phoneRaw}`}
                      className="flex-1 flex items-center justify-center gap-2 bg-white/5 border border-white/10 text-white text-sm font-semibold py-3 rounded-xl hover:bg-white/10 transition-colors"
                    >
                      📞
                    </a>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
