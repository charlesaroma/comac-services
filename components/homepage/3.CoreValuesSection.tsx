'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { Shield, Zap, Heart, Award } from 'lucide-react'

const coreValues = [
  {
    number: '01',
    title: 'Integrity',
    icon: Shield,
    description: 'Transparency and honesty in every engagement',
  },
  {
    number: '02',
    title: 'Agility',
    icon: Zap,
    description: 'Adaptive solutions for evolving challenges',
  },
  {
    number: '03',
    title: 'Sustainability',
    icon: Heart,
    description: 'Long-term impact and responsible practices',
  },
  {
    number: '04',
    title: 'Excellence',
    icon: Award,
    description: 'Continuous improvement in all deliverables',
  },
]

export function CoreValuesSection() {
  return (
    <section className="py-24 md:py-32 bg-gradient-to-b from-slate-900 to-slate-950 relative overflow-hidden">
      {/* Animated background line connecting values */}
      <div className="absolute top-1/2 left-0 right-0 h-px hidden md:block">
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
          className="h-full bg-gradient-to-r from-transparent via-blue-500/30 to-transparent origin-left"
        />
      </div>

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-thin text-white mb-6 tracking-tight">
            Our{' '}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-blue-400">
              Commitment
            </span>
          </h2>
          <p className="text-lg md:text-xl text-gray-400 font-light">
            The values that shape our culture and the outcomes we deliver
          </p>
        </motion.div>

        {/* Values Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {coreValues.map((value, index) => (
            <motion.div
              key={value.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: [0.6, 0.01, 0.05, 0.95],
              }}
              className="group"
            >
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="relative h-full p-8 rounded-2xl border border-white/10 bg-gradient-to-b from-white/5 to-transparent hover:border-blue-500/30 transition-all duration-300 backdrop-blur-sm"
              >
                {/* Number */}
                <div className="flex items-start justify-between mb-6">
                  <motion.span
                    className="text-6xl font-thin bg-clip-text text-transparent bg-gradient-to-br from-blue-400 to-purple-500"
                    whileHover={{ scale: 1.1 }}
                  >
                    {value.number}
                  </motion.span>

                  {/* Icon */}
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    <value.icon className="w-6 h-6 text-blue-400" />
                  </motion.div>
                </div>

                {/* Title */}
                <h3 className="text-2xl font-semibold text-white mb-3 group-hover:text-blue-300 transition-colors">
                  {value.title}
                </h3>

                {/* Description */}
                <p className="text-gray-400 text-sm leading-relaxed">
                  {value.description}
                </p>

                {/* Gradient accent bar */}
                <motion.div
                  className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-b-2xl origin-left"
                  initial={{ scaleX: 0 }}
                  whileHover={{ scaleX: 1 }}
                  transition={{ duration: 0.3 }}
                />

                {/* Glow effect on hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-purple-500/0 group-hover:from-blue-500/10 group-hover:via-purple-500/10 group-hover:to-blue-500/10 rounded-2xl blur-xl transition-all duration-500 -z-10" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Stats Section (Optional) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 pt-12 border-t border-white/10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            {[
              { number: '500+', label: 'Projects Delivered' },
              { number: '98%', label: 'Client Satisfaction' },
              { number: '15+', label: 'Years Experience' },
              { number: '50+', label: 'Expert Team Members' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <motion.p
                  className="text-4xl md:text-5xl font-thin bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 mb-2"
                  whileHover={{ scale: 1.05 }}
                >
                  {stat.number}
                </motion.p>
                <p className="text-sm text-gray-500 uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default CoreValuesSection
