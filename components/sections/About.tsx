'use client'

import { motion } from 'framer-motion'
import { Mic, Zap, Target, Users } from 'lucide-react'

export default function About() {
  const features = [
    {
      icon: Mic,
      title: 'Voice-First Innovation',
      description: 'Specialized in building voice AI agents that understand natural language and context.',
    },
    {
      icon: Zap,
      title: 'Production-Ready',
      description: 'Enterprise-grade solutions designed for scale, reliability, and real-world deployment.',
    },
    {
      icon: Target,
      title: 'Business-Focused',
      description: 'Every solution is built with measurable ROI and business outcomes in mind.',
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'A dedicated team of AI engineers focused exclusively on voice AI innovation.',
    },
  ]

  return (
    <section id="about" className="py-20 bg-white">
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
              About <span className="gradient-text-blue">Kodryx AI Innovation Lab</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A specialized division of Kodryx AI Private Limited, focused exclusively on advancing voice AI technology and building intelligent conversational agents.
            </p>
          </motion.div>

          {/* Main Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-gradient-to-br from-primary-50 to-accent-50 p-8 rounded-2xl">
                <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
                <p className="text-gray-700 mb-4">
                  At Kodryx AI Innovation Lab, we believe voice is the future of human-computer interaction. Our mission is to build voice AI agents that are not just intelligent, but truly understand context, intent, and nuance—enabling businesses to automate complex conversations and deliver exceptional customer experiences.
                </p>
                <p className="text-gray-700">
                  Backed by Kodryx AI Private Limited, we combine deep AI expertise with a laser focus on voice technology, delivering solutions that transform how businesses communicate with their customers and automate their operations.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="bg-white border-2 border-primary-100 p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                    <Mic className="w-6 h-6 text-primary-600" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">Voice AI Specialists</h4>
                </div>
                <p className="text-gray-600">
                  Our entire team is dedicated to voice AI innovation, ensuring we stay at the cutting edge of conversational AI technology.
                </p>
              </div>

              <div className="bg-white border-2 border-accent-100 p-6 rounded-xl">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="w-12 h-12 bg-accent-100 rounded-lg flex items-center justify-center">
                    <Zap className="w-6 h-6 text-accent-600" />
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900">Rapid Innovation</h4>
                </div>
                <p className="text-gray-600">
                  We move fast, iterate quickly, and deploy voice AI solutions that deliver immediate business value.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-gradient-to-br from-white to-gray-50 p-6 rounded-xl border border-gray-100 hover:shadow-lg transition-shadow group"
                >
                  <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                    <Icon className="w-7 h-7 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

