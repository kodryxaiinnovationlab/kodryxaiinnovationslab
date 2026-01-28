'use client'

import { motion } from 'framer-motion'
import {
  Mic,
  Eye,
  ArrowRight,
  Zap,
  Shield,
  Clock,
  Headphones,
  Bot,
} from 'lucide-react'
import Link from 'next/link'

/* ----------------------------------
   EXTRA VOICE AI USE CASES (DATA ONLY)
-----------------------------------*/
const voiceUseCases = [
  {
    icon: Mic,
    title: 'AI Call Handling',
    description: 'Automated voice agents for inbound and outbound customer calls.',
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
  },
  {
    icon: Headphones,
    title: 'Lead Qualification',
    description:
      'An intelligent voice agent that qualifies leads for Insurance, Mortgage, and Real Estate.',
    whatItDoes: [
      'Talks to customers in a human-like voice',
      'Identifies customer intent',
      'Asks relevant qualification questions',
      'Collects budget and requirements',
      'Schedules follow-ups automatically',
    ],
    whyBest: [
      'Improves lead quality',
      'Increases conversions',
      'Works 24/7',
      'Scales instantly',
    ],
  },
  {
    icon: Bot,
    title: 'Hotel Maintenance Assistant',
    description:
      'AI assistant that automates hotel maintenance requests with multilingual support.',
    whatItDoes: [
      'Greets guests and logs maintenance issues',
      'Confirms problems and creates service tickets',
      'Notifies technicians instantly',
      'Supports multilingual conversations',
      'Maintains professional tone',
    ],
    whyBest: [
      'Cuts operational costs',
      'Boosts guest satisfaction',
      'Ensures faster resolution',
      'Works 24/7',
    ],
  },
]

/* ----------------------------------
   MAIN SOLUTIONS
-----------------------------------*/
const solutions = [
  {
    id: 'voice-ai',
    title: 'AI Voice Agents',
    shortDesc: 'Intelligent voice automation for customer interaction',
    description:
      'Deploy intelligent voice agents that understand natural language, handle complex conversations, and provide 24/7 customer support.',
    features: [
      'Natural language understanding',
      '24/7 Availability',
      'Multi-language support',
      'Real-time sentiment analysis',
      'Enterprise security',
    ],
    icon: Mic,
    gradient: 'from-blue-500 to-primary-500',
    href: '/solutions/voice-ai',
    stats: {
      deployed: '60+',
      uptime: '99.9%',
    },
  },
  {
    id: 'vision-ai',
    title: 'AI Vision Agents',
    shortDesc: 'Document intelligence with OCR and fraud prevention',
    description:
      'Transform documents into intelligent digital assets using advanced OCR and image recognition.',
    features: [
      'Advanced OCR',
      'Document verification',
      'Fraud detection',
      'Deepfake prevention',
      'Compliance ready',
    ],
    icon: Eye,
    gradient: 'from-accent-500 to-purple-500',
    href: '/solutions/vision-ai',
    stats: {
      accuracy: '99.8%',
      processing: 'Instant',
    },
  },
]

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="py-20 bg-gradient-to-b from-slate-800 via-slate-900 to-slate-950"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Our AI{' '}
            <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
              Solutions
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Purpose-built AI agents designed to automate critical business
            workflows.
          </p>
        </motion.div>

        {/* MAIN SOLUTIONS GRID */}
        <div className="grid lg:grid-cols-2 gap-8 mb-24">
          {solutions.map((solution, index) => {
            const Icon = solution.icon
            return (
              <motion.div
                key={solution.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative group"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r opacity-0 group-hover:opacity-100 blur-xl transition-all duration-300" />
                <div className="relative bg-slate-800/60 border border-white/10 rounded-2xl p-8">
                  <div
                    className={`w-16 h-16 rounded-xl bg-gradient-to-r ${solution.gradient} flex items-center justify-center mb-6`}
                  >
                    <Icon className="text-white w-8 h-8" />
                  </div>

                  <h3 className="text-3xl font-bold text-white mb-2">
                    {solution.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{solution.shortDesc}</p>
                  <p className="text-gray-300 mb-6">
                    {solution.description}
                  </p>

                  <ul className="space-y-2 mb-6">
                    {solution.features.map((f, i) => (
                      <li key={i} className="text-gray-300 text-sm">
                        • {f}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={solution.href}
                    className={`inline-flex items-center gap-2 bg-gradient-to-r ${solution.gradient} px-6 py-3 rounded-lg text-white font-semibold`}
                  >
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* VOICE AI USE CASES */}
        <div className="grid md:grid-cols-3 gap-8">
          {voiceUseCases.map((useCase, i) => {
            const Icon = useCase.icon
            return (
              <div
                key={i}
                className="bg-slate-800/50 border border-white/10 rounded-xl p-6"
              >
                <Icon className="text-primary-400 mb-4" />
                <h4 className="text-xl font-bold text-white mb-2">
                  {useCase.title}
                </h4>
                <p className="text-gray-400 mb-4">{useCase.description}</p>
                <ul className="text-sm text-gray-300 space-y-1">
                  {useCase.whatItDoes.map((item, idx) => (
                    <li key={idx}>• {item}</li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>

        {/* CAPABILITIES */}
        <div className="grid md:grid-cols-3 gap-6 mt-20 pt-20 border-t border-white/10">
          {[
            { icon: Zap, text: 'Lightning Fast' },
            { icon: Shield, text: 'Enterprise Security' },
            { icon: Clock, text: '24/7 Availability' },
          ].map((cap, i) => {
            const Icon = cap.icon
            return (
              <div key={i} className="flex items-center gap-4">
                <Icon className="text-primary-400" />
                <span className="text-white font-semibold">{cap.text}</span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
