'use client'

import { m, useInView } from 'framer-motion'
import { useRef } from 'react'
import ChatTestimonials from './ChatTestimonials'

export default function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.05 })

  return (
    <div ref={containerRef} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <m.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-radial from-primary-400/15 via-purple-400/10 to-transparent rounded-full blur-3xl"
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -50, 25, 0],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        />
        <m.div
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gradient-radial from-emerald-400/15 via-green-400/10 to-transparent rounded-full blur-3xl"
          animate={{
            x: [0, -80, 40, 0],
            y: [0, 30, -20, 0],
            scale: [1, 0.8, 1.1, 1],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <m.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3 }}
        >
          <m.div
            className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-6 py-2 mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.25, delay: 0.05 }}
          >
            <span className="text-white/80 text-sm font-semibold uppercase tracking-wide">
              💬 Client Success Stories
            </span>
          </m.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 drop-shadow-2xl">
            What Our Clients{' '}
            <span className="bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
              Are Saying
            </span>
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
            Real results from real estate investors who transformed their business with our professional VA team.
          </p>
        </m.div>

        {/* Chat Testimonials */}
        <ChatTestimonials />

        {/* Stats Section - Hidden for now */}
        {/* <m.div
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3, delay: 0.15 }}
        >
          {[
            { value: '500+', label: 'Happy Clients', icon: '😊' },
            { value: '50K+', label: 'Calls Made Monthly', icon: '📞' },
            { value: '98%', label: 'Client Satisfaction', icon: '⭐' },
            { value: '24/7', label: 'Support Available', icon: '🕐' }
          ].map((stat, index) => (
            <m.div
              key={stat.label}
              className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg"
              whileHover={{ scale: 1.05, y: -5 }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.25, delay: 0.2 + index * 0.05 }}
            >
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-primary-600 mb-2">{stat.value}</div>
              <div className="text-sm text-gray-600 font-semibold">{stat.label}</div>
            </m.div>
          ))}
        </m.div> */}
      </div>
    </div>
  )
}

