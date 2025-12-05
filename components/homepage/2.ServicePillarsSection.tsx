// components/homepage/2.ServicePillarsSection.tsx
'use client'
import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { ClipboardCheck, Building2, FileText, Users, Target, BarChart } from 'lucide-react'

const pillars = [
  {
    title: "Procurement Management",
    description: "End-to-end procurement solutions from vendor selection to contract management and supply chain optimization.",
    icon: ClipboardCheck,
  },
  {
    title: "Architectural Design",
    description: "Innovative and sustainable architectural solutions tailored to client needs and regulatory requirements.",
    icon: Building2,
  },
  {
    title: "Compliance & Documentation",
    description: "Comprehensive compliance frameworks and documentation services to meet industry standards.",
    icon: FileText,
  },
  {
    title: "Real Estate Advisory",
    description: "Strategic real estate consulting including property valuation, acquisition, and portfolio management.",
    icon: Users,
  },
  {
    title: "Project Management",
    description: "Full-cycle project oversight ensuring timely delivery, budget adherence, and quality assurance.",
    icon: Target,
  },
  {
    title: "Strategic Consulting",
    description: "Data-driven insights and strategic planning to drive business growth and operational efficiency.",
    icon: BarChart,
  },
]

export default function ServicePillarsSection() {
  return (
    <section className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6 md:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Our Service Pillars
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Integrated solutions across six core disciplines, delivering excellence in every project.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-indigo-50 dark:bg-indigo-900/20">
                      <pillar.icon className="w-5 h-5 text-indigo-600 dark:text-indigo-300" />
                    </div>
                    <CardTitle className="text-lg font-semibold">{pillar.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 dark:text-gray-400">{pillar.description}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}