'use client'

import { motion } from 'framer-motion'
import { Phone, Headphones, Bot, MessageSquare, Clock, Shield } from 'lucide-react'

export default function Solutions() {
  const solutions = [
    {
      icon: Phone,
      title: 'Agent Call Flow System',
      description:
        'A smart voice agent that handles customer queries, collects key details, guides callers through services, and transfers them to specialists when needed.',
      whatItDoes: [
        'Handles customer calls automatically',
        'Collects names, emails, and details accurately',
        'Guides callers through service options',
        'Responds naturally based on the caller’s last message',
        'Transfers calls to specialists when needed',
      ],
      whyBest: [
        'Reduces workload on human agents',
        'Provides consistent, professional responses',
        'Improves customer experience and call efficiency',
        'Scales easily with growing call volume',
      ],
      color: 'primary',
    },
    {
      icon: Headphones,
      title: 'Lead Qualification',
      description:
        'An intelligent voice agent that qualifies customers and captures key details to generate high-quality leads for Insurance, Mortgage, and Real Estate.',
      whatItDoes: [
        'Talks to customers in a human-like voice',
        'Identifies their interest (Insurance / Mortgage / Real Estate)',
        'Asks short, relevant qualification questions',
        'Collects key details like budget, requirements, and email',
        'Sends proposals and sets follow-up calls automatically',
      ],
      whyBest: [
        'Automates customer calls with human-like clarity',
        'Reduces manual effort and improves lead quality',
        'Increases conversions with structured, consistent conversations',
        'Works 24/7 and scales instantly',
      ],
      color: 'accent',
    },
    {
      icon: Bot,
      title: 'Hotel Maintenance Assistant',
      description:
        'A subscription-based AI assistant that automates hotel maintenance requests, reduces staff workload, and delivers fast, human-like multilingual support.',
      whatItDoes: [
        'Greets guests and handles maintenance issues',
        'Confirms problems and logs service requests',
        'Notifies technicians instantly',
        'Supports multilingual conversations',
        'Maintains a calm, friendly, professional tone',
      ],
      whyBest: [
        'Cuts operational costs',
        'Boosts guest satisfaction',
        'Ensures faster issue resolution',
        'Works 24/7 with consistent quality',
      ],
      color: 'primary',
    },
    {
      icon: MessageSquare,
      title: 'Dental AI Receptionist',
      description:
        'Your always-available AI receptionist for dental practices — never misses a call, never keeps anyone waiting.',
      whatItDoes: [
        'Handles new patient inquiries',
        'Books appointments with real-time availability',
        'Manages reschedules and cancellations',
        'Performs emergency triage and transfers to on-call dentists',
        'Supports post-appointment follow-ups',
      ],
      whyBest: [
        'Cuts operational and front-desk costs',
        'Improves patient satisfaction and experience',
        'Ensures faster response and reduced wait times',
        'Works 24/7 with consistent, professional service',
      ],
      color: 'accent',
    },
  ]

  const capabilities = [
    { icon: Clock, text: '24/7 Availability' },
    { icon: Shield, text: 'Enterprise Security' },
    { icon: Bot, text: 'Multi-Channel Support' },
  ]

  return (
    <section id="solutions" className="py-20 bg-gradient-to-br from-gray-50 to-primary-50">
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
              Voice AI <span className="gradient-text-blue">Solutions</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Comprehensive voice AI agent solutions designed to transform how your business communicates and automates operations.
            </p>
          </motion.div>

          {/* Solutions Grid */}
          <div className="grid md:grid-cols-2 gap-8 mb-16">
            {solutions.map((solution, index) => {
              const Icon = solution.icon
              const isPrimary = solution.color === 'primary'
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all border-2 ${
                    isPrimary ? 'border-primary-100' : 'border-accent-100'
                  } group`}
                >
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-6 ${
                    isPrimary ? 'bg-primary-100 group-hover:bg-primary-200' : 'bg-accent-100 group-hover:bg-accent-200'
                  } transition-colors`}>
                    <Icon className={`w-8 h-8 ${
                      isPrimary ? 'text-primary-600' : 'text-accent-600'
                    }`} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{solution.title}</h3>
                  <p className="text-gray-600 mb-6">{solution.description}</p>
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                        What It Does
                      </h4>
                      <ul className="space-y-1.5">
                        {solution.whatItDoes.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-gray-700 text-sm">
                            <div
                              className={`mt-1 w-1.5 h-1.5 rounded-full ${
                                isPrimary ? 'bg-primary-600' : 'bg-accent-600'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 uppercase tracking-wide mb-2">
                        Why It Is the Best Investment
                      </h4>
                      <ul className="space-y-1.5">
                        {solution.whyBest.map((item, idx) => (
                          <li key={idx} className="flex items-start space-x-2 text-gray-700 text-sm">
                            <div
                              className={`mt-1 w-1.5 h-1.5 rounded-full ${
                                isPrimary ? 'bg-primary-600' : 'bg-accent-600'
                              }`}
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>

          {/* Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-lg"
          >
            <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">Key Capabilities</h3>
            <div className="grid md:grid-cols-3 gap-6">
              {capabilities.map((capability, index) => {
                const Icon = capability.icon
                return (
                  <div key={index} className="text-center">
                    <div className="w-16 h-16 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                      <Icon className="w-8 h-8 text-primary-600" />
                    </div>
                    <p className="text-gray-700 font-medium">{capability.text}</p>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

