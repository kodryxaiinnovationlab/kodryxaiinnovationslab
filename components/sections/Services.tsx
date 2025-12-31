'use client'

import { motion } from 'framer-motion'
import { Code, Settings, GraduationCap, BarChart3, Zap, Users } from 'lucide-react'

export default function Services() {
  const services = [
    {
      icon: Code,
      title: 'Voice AI Development',
      description: 'Custom voice AI agent development tailored to your business requirements and use cases.',
      details: ['Custom agent design', 'Natural language processing', 'Voice synthesis & recognition'],
    },
    {
      icon: Settings,
      title: 'Integration & Deployment',
      description: 'Seamless integration with your existing systems and infrastructure for production deployment.',
      details: ['API integration', 'Cloud deployment', 'On-premise options'],
    },
    {
      icon: GraduationCap,
      title: 'AI Training & Consulting',
      description: 'Expert guidance on voice AI strategy, implementation, and best practices for your team.',
      details: ['Strategy workshops', 'Technical training', 'Best practices'],
    },
    {
      icon: BarChart3,
      title: 'Analytics & Optimization',
      description: 'Monitor performance, analyze conversations, and continuously improve your voice AI agents.',
      details: ['Performance metrics', 'Conversation analytics', 'Continuous optimization'],
    },
    {
      icon: Zap,
      title: 'Rapid Prototyping',
      description: 'Quick proof-of-concept development to validate voice AI ideas before full-scale deployment.',
      details: ['Fast iteration', 'MVP development', 'Concept validation'],
    },
    {
      icon: Users,
      title: 'Support & Maintenance',
      description: 'Ongoing support, updates, and maintenance to keep your voice AI agents running smoothly.',
      details: ['24/7 support', 'Regular updates', 'Performance monitoring'],
    },
  ]

  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Our <span className="gradient-text-blue">Services</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              End-to-end voice AI services from strategy to deployment and beyond.
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-xl transition-all group"
                >
                  <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                    <Icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-4">{service.description}</p>
                  <ul className="space-y-2">
                    {service.details.map((detail, idx) => (
                      <li key={idx} className="flex items-center space-x-2 text-sm text-gray-700">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary-600" />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

