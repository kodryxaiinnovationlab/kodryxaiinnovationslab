'use client'

import { motion } from 'framer-motion'
import { CheckCircle2, Globe, Lock, TrendingUp, Clock, Headphones } from 'lucide-react'

export default function Features() {
  const features = [
    {
      icon: Headphones,
      title: 'Natural Conversations',
      description: 'Voice AI agents that understand context, tone, and intent for human-like interactions.',
    },
    {
      icon: Globe,
      title: 'Multi-Language Support',
      description: 'Deploy voice agents in multiple languages to serve global customer bases.',
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      description: 'Bank-level security and compliance with SOC 2, GDPR, and industry standards.',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Infrastructure',
      description: 'Built to handle millions of conversations with auto-scaling and high availability.',
    },
    {
      icon: Clock,
      title: 'Real-Time Processing',
      description: 'Low-latency voice processing for instant responses and seamless conversations.',
    },
    {
      icon: CheckCircle2,
      title: 'Easy Integration',
      description: 'Simple APIs and SDKs for quick integration with your existing tech stack.',
    },
  ]

  return (
    <section className="py-20 bg-gradient-to-br from-primary-50 via-white to-accent-50">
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
              Why Choose <span className="gradient-text-blue">Our Voice AI</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built with enterprise needs in mind—secure, scalable, and designed for real-world deployment.
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition-all border border-gray-100 group"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-100 to-accent-100 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </motion.div>
              )
            })}
          </div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 bg-gradient-to-r from-primary-600 to-accent-600 rounded-2xl p-8 md:p-12 text-center text-white"
          >
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Business with Voice AI?</h3>
            <p className="text-xl mb-8 opacity-90">
              Let's discuss how voice AI agents can automate your operations and enhance customer experiences.
            </p>
            <a
              href="#contact"
              className="inline-block bg-white text-primary-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Schedule a Demo
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

