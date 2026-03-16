'use client'

import { m, useInView } from 'framer-motion'
import { useRef } from 'react'
import Image from 'next/image'

const tools = [
  {
    id: 1,
    name: 'Mojo Dialer',
    description: 'Triple-line power dialer trusted by top real estate teams',
    logo: '/Logo/mojo.png',
    hasImage: true
  },
  {
    id: 2,
    name: 'DFU-VA',
    description: 'Never Run Out of Qualified Seller Leads.',
    logo: '/Logo/DFU.png',
    hasImage: true
  },
  {
    id: 3,
    name: 'Ready Mode',
    description: 'The right predictive dialer for your business',
    logo: '/Logo/rdymode.png',
    hasImage: true
  },
  {
    id: 4,
    name: 'REI Network',
    description: 'Networking & Deal Sharing Platform',
    logo: '/Logo/rei.png',
    hasImage: true
  },
  {
    id: 5,
    name: 'PropStream',
    description: 'Data & Analytics Platform',
    logo: '/Logo/propstream.png',
    hasImage: true
  },
  {
    id: 6,
    name: 'LeadSherpa',
    description: 'Lead Management System',
    logo: '/Logo/lead.png',
    hasImage: true
  }
]

function ToolCard({ tool, index, isInView }: { tool: typeof tools[0]; index: number; isInView: boolean }) {
  return (
    <m.div
      className="group cursor-pointer"
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.25, delay: index * 0.05 }}
      whileHover={{ y: -5 }}
    >
      <div className="professional-glass-strong rounded-3xl p-8 text-center h-full relative overflow-hidden">
        {/* Hover Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary-200/5 to-primary-300/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        <div className="relative z-10">
          {/* Icon/Logo */}
          <div className="flex justify-center mb-6">
            {tool.hasImage ? (
              <div className="w-16 h-16 rounded-2xl overflow-hidden bg-white shadow-lg">
                <Image
                  src={tool.logo as string}
                  alt={`${tool.name} logo`}
                  width={64}
                  height={64}
                  className="w-full h-full object-contain p-2"
                />
              </div>
            ) : (
              tool.logo
            )}
          </div>

          {/* Name */}
          <h3 className="text-xl lg:text-2xl font-bold text-secondary-900 mb-3">
            {tool.name}
          </h3>

          {/* Description */}
          <p className="text-secondary-600 text-sm lg:text-base">
            {tool.description}
          </p>
        </div>
      </div>
    </m.div>
  )
}

export default function Tools() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, amount: 0.2 })

  return (
    <div ref={containerRef} className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <m.div
          className="absolute top-1/3 left-1/3 w-96 h-96 bg-gradient-radial from-primary-200/15 via-primary-300/8 to-transparent rounded-full blur-3xl"
          animate={{
            x: [0, 150, 0],
            y: [0, -75, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <m.div
          className="text-center mb-16 lg:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 drop-shadow-lg">
            Trusted Tools &{' '}
            <span className="text-white/90 drop-shadow-md">
              Partner Companies
            </span>
          </h2>
          <m.p
            className="text-xl text-white max-w-4xl mx-auto leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.3, delay: 0.05 }}
          >
            We only work with platforms that match our standards for speed, data quality, and performance. 
            Together, they power the engine behind your deal flow.
          </m.p>
        </m.div>

        {/* Tools Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {tools.map((tool, index) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>

        {/* Bottom Section */}
        <m.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <div className="professional-glass-strong rounded-2xl p-8 lg:p-12 max-w-4xl mx-auto">
            <h3 className="text-2xl lg:text-3xl font-bold text-secondary-900 mb-6">
              Seamless Integration with Your Existing Stack
            </h3>
            <p className="text-secondary-700 text-lg mb-8 leading-relaxed">
              Our VAs are trained to work with all major real estate platforms and tools. 
              We adapt to your existing workflow, so there&apos;s no learning curve or system changes required.
            </p>
            
            {/* Integration Benefits */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  ),
                  title: 'Quick Setup',
                  description: 'Get started in days, not weeks'
                },
                {
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  ),
                  title: 'Zero Disruption',
                  description: 'Works with your current tools'
                },
                {
                  icon: (
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  ),
                  title: 'Better Results',
                  description: 'Optimized for deal flow'
                }
              ].map((benefit, index) => (
                <m.div
                  key={index}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.25, delay: 0.25 + index * 0.05 }}
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-200 to-primary-300 rounded-xl flex items-center justify-center text-white mx-auto mb-4">
                    {benefit.icon}
                  </div>
                  <h4 className="text-secondary-900 font-semibold mb-2">{benefit.title}</h4>
                  <p className="text-secondary-600 text-sm">{benefit.description}</p>
                </m.div>
              ))}
            </div>

          </div>
        </m.div>
      </div>
    </div>
  )
}

