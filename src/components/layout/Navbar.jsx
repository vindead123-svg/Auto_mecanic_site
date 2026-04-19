import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { COMPANY } from '../../utils/constants'

const NAV_LINKS = [
  { label: 'Услуги', href: '#services' },
  { label: 'Оборудование', href: '#technology' },
  { label: 'Команда', href: '#team' },
  { label: 'Отзывы', href: '#reviews' },
  { label: 'Контакты', href: '#location' },
]

function WhatsAppIcon() {
  return (
    <svg className="w-5 h-5 fill-[#25D366]" viewBox="0 0 24 24">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
    </svg>
  )
}

function TelegramIcon() {
  return (
    <svg className="w-5 h-5 fill-[#2AABEE]" viewBox="0 0 24 24">
      <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
    </svg>
  )
}

export default function Navbar({ onBooking }) {
  const [scrollY, setScrollY] = useState(0)
  const [menuOpen, setMenuOpen] = useState(false)
  const [logoError, setLogoError] = useState(false)

  useEffect(() => {
    const handler = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isScrolled = scrollY > 30

  return (
    <>
      <motion.nav
        animate={{
          backgroundColor: isScrolled ? 'rgba(10,10,11,0.95)' : 'rgba(0,0,0,0)',
          borderBottomColor: isScrolled ? 'rgba(42,42,48,1)' : 'rgba(42,42,48,0)',
        }}
        transition={{ duration: 0.3 }}
        className="fixed top-0 left-0 right-0 z-50 border-b"
        style={{ backdropFilter: isScrolled ? 'blur(12px)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2.5 group shrink-0">
              {!logoError ? (
                <img
                  src="/assets/logo.png"
                  alt="DUO Technics"
                  className="h-9 md:h-10 w-auto object-contain"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <>
                  <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center shrink-0">
                    <span className="text-white font-bold text-sm">D</span>
                  </div>
                  <div className="leading-tight">
                    <span className="font-bold text-white text-lg tracking-tight">DUO</span>
                    <span className="text-accent font-bold text-lg tracking-tight"> Technics</span>
                  </div>
                </>
              )}
            </a>

            {/* Desktop nav */}
            <div className="hidden md:flex items-center gap-6 lg:gap-8">
              {NAV_LINKS.map(link => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-sm text-gray-400 hover:text-white transition-colors duration-200 font-medium"
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* Desktop right: messengers + phone + CTA */}
            <div className="hidden md:flex items-center gap-3">
              {/* Messenger icons */}
              <a
                href={COMPANY.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/8 hover:bg-[#25D366]/20 border border-white/10 flex items-center justify-center transition-colors"
                title="WhatsApp"
              >
                <WhatsAppIcon />
              </a>
              <a
                href={COMPANY.telegram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/8 hover:bg-[#2AABEE]/20 border border-white/10 flex items-center justify-center transition-colors"
                title="Telegram"
              >
                <TelegramIcon />
              </a>

              <a
                href={`tel:${COMPANY.phoneRaw}`}
                className="text-sm text-gray-300 hover:text-white transition-colors font-medium ml-1"
              >
                {COMPANY.phone}
              </a>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={onBooking}
                className="bg-accent hover:bg-accent-dark text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors duration-200"
              >
                Записаться
              </motion.button>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.5 rounded-xl"
              aria-label="Меню"
            >
              <motion.span
                animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="block w-6 h-0.5 bg-white origin-center"
              />
              <motion.span
                animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                transition={{ duration: 0.15 }}
                className="block w-6 h-0.5 bg-white"
              />
              <motion.span
                animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.2 }}
                className="block w-6 h-0.5 bg-white origin-center"
              />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl flex flex-col pt-20 pb-8 px-6"
            onClick={() => setMenuOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25, delay: 0.05 }}
              className="flex flex-col gap-1 flex-1"
              onClick={e => e.stopPropagation()}
            >
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 + i * 0.06 }}
                  onClick={() => setMenuOpen(false)}
                  className="text-2xl font-semibold text-white py-4 border-b border-border hover:text-accent transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}

              <div className="mt-auto pt-8 flex flex-col gap-3">
                <div className="flex gap-3">
                  <a
                    href={COMPANY.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#25D366]/15 border border-[#25D366]/30 text-white font-semibold"
                  >
                    <WhatsAppIcon /> WhatsApp
                  </a>
                  <a
                    href={COMPANY.telegram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-2xl bg-[#2AABEE]/15 border border-[#2AABEE]/30 text-white font-semibold"
                  >
                    <TelegramIcon /> Telegram
                  </a>
                </div>
                <a
                  href={`tel:${COMPANY.phoneRaw}`}
                  className="flex items-center gap-3 text-gray-300 text-lg font-medium"
                >
                  <span className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center text-accent">📞</span>
                  {COMPANY.phone}
                </a>
                <button
                  onClick={() => { setMenuOpen(false); onBooking() }}
                  className="w-full bg-accent text-white font-bold text-lg py-4 rounded-2xl mt-1"
                >
                  Записаться на сервис
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
