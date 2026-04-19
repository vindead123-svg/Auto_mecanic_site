import { useRef } from 'react'
import { motion } from 'framer-motion'
import { REVIEWS } from '../../utils/constants'

function StarRating({ rating }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <svg key={i} className={`w-4 h-4 ${i < rating ? 'fill-yellow-400' : 'fill-gray-700'}`} viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/>
        </svg>
      ))}
    </div>
  )
}

function ReviewCard({ review }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-5 flex flex-col gap-4 h-full min-w-[280px] sm:min-w-[320px] snap-start shrink-0 sm:shrink">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="font-semibold text-white text-sm">{review.name}</p>
          <p className="text-gray-600 text-xs mt-0.5">{review.date}</p>
        </div>
        <div className="shrink-0 flex flex-col items-end gap-1">
          <StarRating rating={review.rating} />
          <span className="text-xs text-gray-600">{review.source}</span>
        </div>
      </div>

      {/* Text */}
      <p className="text-gray-300 text-sm leading-relaxed flex-1">{review.text}</p>

      {/* Footer */}
      <div className="flex items-center gap-2 pt-2 border-t border-border">
        <div className="w-6 h-6 rounded-full bg-accent/15 flex items-center justify-center">
          <svg className="w-3 h-3 fill-accent" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/>
          </svg>
        </div>
        <span className="text-xs text-gray-500">Подтверждённая поездка</span>
      </div>
    </div>
  )
}

export default function Reviews({ onBook }) {
  const scrollRef = useRef(null)

  const scroll = (dir) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir * 340, behavior: 'smooth' })
    }
  }

  return (
    <section id="reviews" className="py-20 sm:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-3"
        >
          <span className="text-accent text-sm font-semibold uppercase tracking-widest">Отзывы клиентов</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Что говорят <span className="text-gradient">клиенты</span>
          </h2>

          {/* Rating summary */}
          <div className="flex items-center gap-4 bg-card border border-border rounded-2xl px-5 py-4 shrink-0">
            <div className="text-center">
              <p className="text-4xl font-extrabold text-accent leading-none">4.9</p>
              <StarRating rating={5} />
              <p className="text-xs text-gray-500 mt-1">127 отзывов</p>
            </div>
            <div className="w-px h-12 bg-border" />
            <div className="flex flex-col gap-1">
              {[5, 4, 3].map(stars => (
                <div key={stars} className="flex items-center gap-2">
                  <span className="text-xs text-gray-500 w-4">{stars}★</span>
                  <div className="w-20 h-1.5 bg-bg rounded-full overflow-hidden">
                    <div
                      className="h-full bg-yellow-400 rounded-full"
                      style={{ width: stars === 5 ? '92%' : stars === 4 ? '6%' : '2%' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Sources badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="flex gap-3 mb-8 flex-wrap"
        >
          {['Яндекс Карты', 'Google Maps', '2ГИС'].map(source => (
            <span key={source} className="flex items-center gap-1.5 text-xs text-gray-400 bg-card border border-border px-3 py-1.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-accent" />
              {source}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Carousel */}
      <div className="relative">
        {/* Scroll arrows — desktop */}
        <button
          onClick={() => scroll(-1)}
          className="hidden sm:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-card border border-border rounded-full items-center justify-center text-white hover:border-accent/50 hover:text-accent transition-colors"
        >
          ←
        </button>
        <button
          onClick={() => scroll(1)}
          className="hidden sm:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-card border border-border rounded-full items-center justify-center text-white hover:border-accent/50 hover:text-accent transition-colors"
        >
          →
        </button>

        <motion.div
          ref={scrollRef}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex gap-4 overflow-x-auto pb-4 px-4 sm:px-16 lg:px-20 scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none', scrollSnapType: 'x mandatory' }}
        >
          {REVIEWS.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="flex-1 min-w-[280px] sm:min-w-[340px] max-w-[380px]"
              style={{ scrollSnapAlign: 'start' }}
            >
              <ReviewCard review={review} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-card border border-border rounded-2xl px-6 py-5"
        >
          <div>
            <p className="text-white font-semibold">Присоединитесь к 500+ довольным клиентам</p>
            <p className="text-gray-500 text-sm mt-0.5">Запишитесь на бесплатную диагностику уже сегодня</p>
          </div>
          <button
            onClick={onBook}
            className="shrink-0 bg-accent hover:bg-accent-dark text-white font-bold px-7 py-3.5 rounded-full transition-colors text-sm"
          >
            Записаться →
          </button>
        </motion.div>
      </div>
    </section>
  )
}
