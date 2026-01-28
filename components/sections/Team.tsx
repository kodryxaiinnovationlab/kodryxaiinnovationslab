'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'
import { Linkedin, Mail, Globe } from 'lucide-react'

export default function Team() {
  const team = [
    {
      name: 'Yerramsetti Surya Narayana Murty',
      title: 'Director & Founder',
      image: '/images/Surya-Narayana-Murty.jpeg',
      bio: 'Visionary leader driving AI innovation and digital transformation for enterprises.',
      social: {
        linkedin: '#',
        email: 'contact@kodryx.com',
        website: '#'
      }
    },
    {
      name: 'Kolla Sujatha',
      title: 'Director',
      image: '/images/kolla-sujatha.jpeg',
      bio: 'Strategic innovator focused on expanding AI solutions and market reach.',
      social: {
        linkedin: '#',
        email: 'contact@kodryx.com',
        website: '#'
      }
    },
  ]

  return (
    <section id="team" className="py-20 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
              Meet Our <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">Leadership</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Experienced visionaries leading the AI innovation revolution with deep expertise and strategic vision.
            </p>
          </motion.div>

          {/* Team Grid */}
          <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative"
              >
                {/* Card Background Gradient */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary-500 to-accent-500 opacity-0 group-hover:opacity-30 transition-opacity duration-300 blur-xl" />
                
                {/* Card Content */}
                <div className="relative bg-slate-800/50 backdrop-blur-xl border border-white/10 group-hover:border-white/20 rounded-2xl p-8 transition-all duration-300 h-full">
                  {/* Image Container */}
                  <div className="relative w-full h-64 mb-6 rounded-xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-accent-500/20 z-10" />
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  {/* Info */}
                  <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-primary-400 font-semibold mb-4">{member.title}</p>
                  <p className="text-gray-300 mb-6 leading-relaxed">{member.bio}</p>

                  {/* Social Links */}
                  <div className="flex items-center space-x-4 pt-6 border-t border-white/10">
                    <a
                      href={member.social.linkedin}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-all"
                      aria-label="LinkedIn"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                    <a
                      href={`mailto:${member.social.email}`}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-all"
                      aria-label="Email"
                    >
                      <Mail className="w-5 h-5" />
                    </a>
                    <a
                      href={member.social.website}
                      className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-all"
                      aria-label="Website"
                    >
                      <Globe className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Company Mission */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-20 pt-20 border-t border-white/10"
          >
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  Our <span className="bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">Mission</span>
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-4">
                  At Kodryx AI Innovation Lab, we're dedicated to transforming businesses into AI-enabled organizations. We believe that artificial intelligence should be accessible, practical, and transformative for every enterprise.
                </p>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Our team is committed to delivering cutting-edge AI solutions that automate workflows, enhance decision-making, and unlock unprecedented growth opportunities for our clients.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {[
                  { value: '10+', label: 'Enterprise Clients' },
                  { value: '60+', label: 'Voice AI Agents' },
                  { value: '99.8%', label: 'Accuracy Rate' },
                  { value: '24/7', label: 'Support' },
                ].map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 + idx * 0.1 }}
                    className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-colors"
                  >
                    <div className="text-2xl font-bold bg-gradient-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent mb-2">
                      {stat.value}
                    </div>
                    <div className="text-gray-400 text-sm">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
