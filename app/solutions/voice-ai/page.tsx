'use client'

import { motion } from 'framer-motion'
import { Mic, Phone, Headphones, Bot, MessageSquare, Clock, Shield, CheckCircle, ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function VoiceAISolution() {
  const solutions = [
    {
      icon: Phone,
      title: 'Agent Call Flow System',
      description: 'A smart voice agent that handles customer queries, collects key details, guides callers through services, and transfers them to specialists when needed.',
      whatItDoes: [
        'Handles customer calls automatically',
        'Collects names, emails, and details accurately',
        'Guides callers through service options',
        'Responds naturally based on the callers last message',
        'Transfers calls to specialists when needed',
      ],
      benefits: [
        'Reduces workload on human agents',
        'Provides consistent, professional responses',
        'Improves customer experience and call efficiency',
        'Scales easily with growing call volume',
      ],
    },
    {
      icon: Headphones,
      title: 'Lead Qualification',
      description: 'An intelligent voice agent that qualifies customers and captures key details to generate high-quality leads for Insurance, Mortgage, and Real Estate.',
      whatItDoes: [
        'Talks to customers in a human-like voice',
        'Identifies their interest (Insurance / Mortgage / Real Estate)',
        'Asks short, relevant qualification questions',
        'Collects key details like budget, requirements, and email',
        'Sends proposals and sets follow-up calls automatically',
      ],
      benefits: [
        'Automates customer calls with human-like clarity',
        'Reduces manual effort and improves lead quality',
        'Increases conversions with structured, consistent conversations',
        'Works 24/7 and scales instantly',
      ],
    },
    {
      icon: Bot,
      title: 'Hotel Maintenance Assistant',
      description: 'A subscription-based AI assistant that automates hotel maintenance requests, reduces staff workload, and delivers fast, human-like multilingual support.',
      whatItDoes: [
        'Greets guests and handles maintenance issues',
        'Confirms problems and logs service requests',
        'Notifies technicians instantly',
        'Supports multilingual conversations',
        'Maintains a calm, friendly, professional tone',
      ],
      benefits: [
        'Cuts operational costs',
        'Boosts guest satisfaction',
        'Ensures faster issue resolution',
        'Works 24/7 with consistent quality',
      ],
    },
    {
      icon: MessageSquare,
      title: 'Dental AI Receptionist',
      description: 'Your always-available AI receptionist for dental practices — never misses a call, never keeps anyone waiting.',
      whatItDoes: [
        'Handles new patient inquiries',
        'Books appointments with real-time availability',
        'Manages reschedules and cancellations',
        'Performs emergency triage and transfers to on-call dentists',
        'Supports post-appointment follow-ups',
      ],
      benefits: [
        'Cuts operational and front-desk costs',
        'Improves patient satisfaction and experience',
        'Ensures faster response and reduced wait times',
        'Works 24/7 with consistent, professional service',
      ],
    },
  ]

  return (
    <main className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-float" />
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-accent-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg mb-8 border border-white/20">
              <Mic className="w-4 h-4 text-primary-400" />
              <span className="text-sm font-medium text-white">AI Voice Agent Solutions</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
              <span className="block">Intelligent Voice</span>
              <span className="block mt-2">
                <span className="bg-gradient-to-r from-primary-400 via-blue-400 to-accent-400 bg-clip-text text-transparent">
                  Automation Solutions
                </span>
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Deploy powerful voice AI agents that understand natural language, handle complex conversations, and provide exceptional customer support 24/7.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="#solutions"
                className="group bg-gradient-to-r from-primary-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all shadow-lg flex items-center space-x-2"
              >
                <span>Explore Solutions</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#contact"
                className="group bg-white/10 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white/20 transition-all shadow-lg border border-white/20 flex items-center space-x-2"
              >
                <span>Schedule Demo</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section id="solutions" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Our Voice AI <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">Applications</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Proven voice AI solutions tailored for different industries and use cases.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              {solutions.map((solution, index) => {
                const Icon = solution.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group relative"
                  >
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 to-accent-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl" />
                    
                    <div className="relative bg-slate-800/50 backdrop-blur-xl border border-white/10 group-hover:border-white/20 rounded-2xl p-8 transition-all duration-300">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-primary-500 to-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2">{solution.title}</h3>
                      <p className="text-gray-300 mb-6">{solution.description}</p>

                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">What It Does</h4>
                          <ul className="space-y-2">
                            {solution.whatItDoes.map((item, idx) => (
                              <li key={idx} className="flex items-start space-x-3 text-gray-300">
                                <CheckCircle className="w-4 h-4 text-primary-400 mt-0.5 flex-shrink-0" />
                                <span className="text-sm">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Key Benefits</h4>
                          <ul className="space-y-2">
                            {solution.benefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-start space-x-3 text-gray-300">
                                <CheckCircle className="w-4 h-4 text-accent-400 mt-0.5 flex-shrink-0" />
                                <span className="text-sm">{benefit}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Advanced <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">Capabilities</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: Mic,
                  title: 'Natural Language Understanding',
                  description: 'Powered by advanced AI, our agents understand context and nuance in human conversation.'
                },
                {
                  icon: Clock,
                  title: '24/7 Availability',
                  description: 'Always-on support that never takes a break, handling peak volumes with ease.'
                },
                {
                  icon: Shield,
                  title: 'Enterprise Security',
                  description: 'Bank-grade encryption and compliance with industry standards (HIPAA, GDPR).'
                },
                {
                  icon: Phone,
                  title: 'Seamless Integration',
                  description: 'Easy integration with your existing CRM, telephony, and business systems.'
                },
                {
                  icon: Headphones,
                  title: 'Multi-Language Support',
                  description: 'Support customers globally with multilingual voice agent capabilities.'
                },
                {
                  icon: Bot,
                  title: 'Continuous Learning',
                  description: 'AI agents improve over time with machine learning and human feedback.'
                },
              ].map((feature, index) => {
                const FeatureIcon = feature.icon
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:bg-slate-800/70 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-lg bg-primary-500/20 flex items-center justify-center mb-4">
                      <FeatureIcon className="w-6 h-6 text-primary-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-300 text-sm">{feature.description}</p>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 border-t border-white/10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center bg-gradient-to-r from-primary-500/20 to-accent-500/20 backdrop-blur-sm border border-primary-500/30 rounded-2xl p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Customer Experience?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Deploy our AI voice agents and unlock 24/7 customer support with human-like precision.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary-500 to-blue-500 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl transition-all shadow-lg"
            >
              <span>Schedule Your Free Demo</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
