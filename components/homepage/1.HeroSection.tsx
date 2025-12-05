// components/homepage/1.HeroSection.tsx
'use client'
import React from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Shield, Lightbulb, HeartHandshake } from 'lucide-react'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'

const coreFocus = [
  {
    title: "OUR PURPOSE",
    icon: Lightbulb,
    description: "Deliver reliable, high-impact consulting services for sustainable growth.",
  },
  {
    title: "WE ARE TRUSTED",
    icon: Shield,
    description: "Operational excellence powered by integrity and a proven delivery record.",
  },
  {
    title: "WE CARE FOR YOU",
    icon: HeartHandshake,
    description: "A client-first approach — proactive, supportive, and results driven.",
  },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?q=80&w=1920"
          alt="Professional team collaboration"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
          quality={90}
        />
        {/* Dark Overlay for Better Text Contrast */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 md:px-8 lg:px-12 relative z-10 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-[3.5rem] font-bold leading-tight text-white mb-6"
            >
              Comac Services Limited
              <br />
              <span className="text-blue-300">Design · Procure · Manage</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="text-lg md:text-xl text-gray-100 max-w-3xl mx-auto leading-relaxed mb-8"
            >
              We deliver integrated solutions across procurement, architectural design, real estate and compliance helping organisations build, operate and grow with confidence.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button 
                asChild 
                size="lg"
                className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-6 text-base font-semibold rounded-lg"
              >
                <Link href="/services">
                  Discover Our Services
                </Link>
              </Button>
              
              <Button 
                asChild
                variant="outline"
                size="lg"
                className="border-2 border-white text-white hover:bg-white/10 px-8 py-6 text-base font-semibold rounded-lg backdrop-blur-sm"
              >
                <Link href="/contact">
                  Contact Sales
                </Link>
              </Button>
            </motion.div>
          </div>

          {/* Core Focus Cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-20"
          >
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {coreFocus.map((item, idx) => (
                <Card
                  key={idx}
                  className="bg-white/95 backdrop-blur-sm border-white/20 shadow-xl rounded-xl p-6 hover:shadow-2xl transition-all duration-300 hover:-translate-y-1"
                >
                  <CardHeader className="p-0 mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center">
                        <item.icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <CardTitle className="text-base font-bold text-gray-800">
                        {item.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-0">
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}