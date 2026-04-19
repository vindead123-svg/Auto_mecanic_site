import { useState } from 'react'
import { motion } from 'framer-motion'
import { COMPANY } from '../../utils/constants'
import { applyPhoneMask, isPhoneComplete } from '../../utils/phoneMask'

const TG_TOKEN = import.meta.env.VITE_TG_BOT_TOKEN
const TG_CHAT = import.meta.env.VITE_TG_CHAT_ID

const NAV_LINKS = [
  { label: 'Услуги и цены', href: '#services' },
  { label: 'Оборудование', href: '#technology' },
  { label: 'Наша команда', href: '#team' },
  { label: 'Гарантии', href: '#guarantees' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#location' },
]

function ContactForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [msg, setMsg] = useState('')
  const [status, setStatus] = useState('idle')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!isPhoneComplete(phone) || !name.trim()) return
    setStatus('loading')

    const text = `❓ Вопрос мастеру-приёмщику\n\nИмя: ${name}\nТелефон: ${phone}${msg ? `\nСообщение: ${msg}` : ''}`

    try {
      if (TG_TOKEN && TG_CHAT) {
        await fetch(`https://api.telegram.org/bot${TG_TOKEN}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ chat_id: TG_CHAT, text }),
        })
      }
      setStatus('success')
      setName(''); setPhone(''); setMsg('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="Ваше имя"
          required
          className="bg-bg border border-border text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors placeholder-gray-600"
        />
        <input
          type="tel"
          value={phone}
          onChange={e => setPhone(applyPhoneMask(e.target.value))}
          placeholder="+7 (___) ___-__-__"
          required
          className="bg-bg border border-border text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors placeholder-gray-600"
        />
      </div>
      <textarea
        value={msg}
        onChange={e => setMsg(e.target.value)}
        rows={3}
        placeholder="Задайте вопрос мастеру-приёмщику..."
        className="bg-bg border border-border text-white rounded-xl px-4 py-3.5 text-sm focus:outline-none focus:border-accent transition-colors placeholder-gray-600 resize-none"
      />
      {status === 'success' ? (
        <div className="flex items-center gap-2 text-green-400 text-sm font-medium py-2">
          <span>✓</span> Сообщение отправлено! Ответим в течение 15 минут.
        </div>
      ) : (
        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full sm:w-auto bg-accent hover:bg-accent-dark disabled:opacity-50 text-white font-bold px-8 py-3.5 rounded-full transition-colors text-sm"
        >
          {status === 'loading' ? 'Отправляем...' : 'Отправить вопрос →'}
        </button>
      )}
    </form>
  )
}

export default function Footer({ onBook }) {
  return (
    <footer className="border-t border-border pb-20 md:pb-0">
      {/* CTA banner */}
      <div className="bg-accent/5 border-b border-border/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            {/* Contact form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-accent text-sm font-semibold uppercase tracking-widest mb-3 block">Задать вопрос</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                Спросите мастера-приёмщика
              </h2>
              <ContactForm />
            </motion.div>

            {/* Quick contact options */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex flex-col gap-5"
            >
              <h3 className="text-lg font-bold text-white">Или напишите напрямую</h3>
              <p className="text-gray-400 text-sm">Ответим в мессенджере в течение 5 минут в рабочее время.</p>

              <div className="flex flex-col gap-3">
                <a
                  href={COMPANY.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-[#25D366]/8 border border-[#25D366]/20 hover:bg-[#25D366]/15 rounded-2xl p-4 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-full bg-[#25D366] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm group-hover:text-[#25D366] transition-colors">WhatsApp</p>
                    <p className="text-gray-500 text-xs">Быстрый ответ + видеоотчёт</p>
                  </div>
                </a>

                <a
                  href={COMPANY.telegram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 bg-[#0088cc]/8 border border-[#0088cc]/20 hover:bg-[#0088cc]/15 rounded-2xl p-4 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-full bg-[#0088cc] flex items-center justify-center shrink-0">
                    <svg className="w-5 h-5 fill-white" viewBox="0 0 24 24">
                      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                    </svg>
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm group-hover:text-[#0088cc] transition-colors">Telegram {COMPANY.telegramHandle}</p>
                    <p className="text-gray-500 text-xs">Канал и личные сообщения</p>
                  </div>
                </a>

                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-center gap-4 bg-card border border-border hover:border-accent/40 rounded-2xl p-4 transition-colors group"
                >
                  <div className="w-11 h-11 rounded-full bg-accent/15 flex items-center justify-center shrink-0 text-xl">📞</div>
                  <div>
                    <p className="text-white font-semibold text-sm group-hover:text-accent transition-colors">{COMPANY.phone}</p>
                    <p className="text-gray-500 text-xs">{COMPANY.hours.weekdays}</p>
                  </div>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div>
            <div className="flex items-center gap-2 mb-1">
              <div className="w-7 h-7 rounded-full bg-accent flex items-center justify-center">
                <span className="text-white font-bold text-xs">D</span>
              </div>
              <span className="font-bold text-white">DUO <span className="text-accent">Technics</span></span>
            </div>
            <p className="text-gray-600 text-xs">{COMPANY.tagline}</p>
          </div>

          {/* Nav links */}
          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {NAV_LINKS.map(link => (
              <a key={link.href} href={link.href} className="text-xs text-gray-600 hover:text-white transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-gray-700 text-xs shrink-0">
            © {new Date().getFullYear()} DUO Technics
          </p>
        </div>
      </div>
    </footer>
  )
}
