'use client'

import { motion } from 'framer-motion'
import { Eye, FileText, Shield, Zap, CheckCircle, ArrowRight, AlertCircle, Lock } from 'lucide-react'
import Link from 'next/link'

export default function VisionAISolution() {
  const solutions = [
    {
      icon: FileText,
      title: 'Legal Document Digitization',
      description: 'Automated OCR for converting legal documents to secure digital formats with tamper-proof verification.',
      features: [
        'High-precision text extraction',
        'Signature verification',
        'Metadata preservation',
        'Compliance documentation',
        'Archive-ready formatting',
      ],
      benefits: [
        'Eliminates manual data entry',
        'Ensures document authenticity',
        'Maintains legal compliance',
        'Reduces processing time by 80%',
      ],
    },
    {
      icon: AlertCircle,
      title: 'Fraud Detection & Prevention',
      description: 'Advanced image analysis to detect tampering, forgeries, and prevent deepfakes in critical documents.',
      features: [
        'Tampering detection',
        'Deepfake identification',
        'Forgery prevention',
        'Pattern recognition',
        'Real-time alerts',
      ],
      benefits: [
        'Proactive fraud prevention',
        'Document integrity assurance',
        'Regulatory compliance',
        'Reduced financial losses',
      ],
    },
    {
      icon: Lock,
      title: 'Secure Document Management',
      description: 'Enterprise-grade secure storage and management of digitized documents with encryption and access control.',
      features: [
        'End-to-end encryption',
        'Role-based access control',
        'Audit trails',
        'Version control',
        'Backup & recovery',
      ],
      benefits: [
        'Bank-grade security',
        'Full compliance coverage',
        'Instant retrieval',
        'Disaster recovery',
      ],
    },
    {
      icon: Zap,
      title: 'Real-Time Document Processing',
      description: 'Lightning-fast processing of bulk documents with instant analysis and categorization.',
      features: [
        'Batch processing',
        'Auto-categorization',
        'Content indexing',
        'Metadata extraction',
        'Smart organization',
      ],
      benefits: [
        'Instant availability',
        'Reduced manual sorting',
        'Easy searchability',
        'Better organization',
      ],
    },
  ]

  return (
    <main className="bg-gradient-to-b from-slate-900 via-slate-800 to-slate-950">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        {/* Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-float" />
          <div className="absolute top-1/3 right-0 w-96 h-96 bg-purple-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-40 animate-float" style={{ animationDelay: '2s' }} />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full shadow-lg mb-8 border border-white/20">
              <Eye className="w-4 h-4 text-accent-400" />
              <span className="text-sm font-medium text-white">AI Vision Agent Solutions</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-white">
              <span className="block">Intelligent Document</span>
              <span className="block mt-2">
                <span className="bg-gradient-to-r from-accent-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Intelligence Platform
                </span>
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto">
              Transform paper documents into intelligent digital assets using advanced OCR and image recognition. Prevent fraud, stop deepfakes, and ensure document authenticity.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="#solutions"
                className="group bg-gradient-to-r from-accent-500 to-purple-500 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:shadow-2xl transition-all shadow-lg flex items-center space-x-2"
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
                Our Vision AI <span className="bg-gradient-to-r from-accent-400 to-purple-400 bg-clip-text text-transparent">Applications</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Advanced document intelligence solutions for secure and compliant business operations.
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
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-accent-500 to-purple-500 opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl" />
                    
                    <div className="relative bg-slate-800/50 backdrop-blur-xl border border-white/10 group-hover:border-white/20 rounded-2xl p-8 transition-all duration-300">
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-accent-500 to-purple-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-white" />
                      </div>

                      <h3 className="text-2xl font-bold text-white mb-2">{solution.title}</h3>
                      <p className="text-gray-300 mb-6">{solution.description}</p>

                      <div className="space-y-4">
                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Key Features</h4>
                          <ul className="space-y-2">
                            {solution.features.map((feature, idx) => (
                              <li key={idx} className="flex items-start space-x-3 text-gray-300">
                                <CheckCircle className="w-4 h-4 text-accent-400 mt-0.5 flex-shrink-0" />
                                <span className="text-sm">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="text-sm font-semibold text-gray-300 uppercase tracking-wide mb-3">Key Benefits</h4>
                          <ul className="space-y-2">
                            {solution.benefits.map((benefit, idx) => (
                              <li key={idx} className="flex items-start space-x-3 text-gray-300">
                                <CheckCircle className="w-4 h-4 text-purple-400 mt-0.5 flex-shrink-0" />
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

      {/* OCR Technology */}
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
                Advanced OCR <span className="bg-gradient-to-r from-accent-400 to-purple-400 bg-clip-text text-transparent">Technology</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Industry-leading optical character recognition with 99.8% accuracy
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="space-y-6">
                  {[
                    {
                      title: 'Multi-Language Support',
                      description: 'Recognize and extract text in 100+ languages with perfect accuracy.'
                    },
                    {
                      title: 'Handwriting Recognition',
                      description: 'Accurately process handwritten documents and signatures.'
                    },
                    {
                      title: 'Table & Form Extraction',
                      description: 'Intelligent extraction of structured data from complex layouts.'
                    },
                    {
                      title: 'Quality Assurance',
                      description: 'Automatic quality checks to ensure document completeness.'
                    },
                  ].map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: idx * 0.1 }}
                      className="flex items-start space-x-4"
                    >
                      <div className="w-10 h-10 rounded-lg bg-accent-500/20 flex items-center justify-center flex-shrink-0 mt-1">
                        <CheckCircle className="w-6 h-6 text-accent-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                        <p className="text-gray-300">{item.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                {[
                  { stat: '99.8%', label: 'Accuracy Rate' },
                  { stat: '<2s', label: 'Processing Time' },
                  { stat: '100+', label: 'Languages Supported' },
                  { stat: '24/7', label: 'Availability' },
                ].map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.5 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-xl p-6 hover:border-accent-500/50 transition-colors"
                  >
                    <div className="text-3xl font-bold bg-gradient-to-r from-accent-400 to-purple-400 bg-clip-text text-transparent mb-2">
                      {item.stat}
                    </div>
                    <div className="text-gray-300">{item.label}</div>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Security & Compliance */}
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
                Security & <span className="bg-gradient-to-r from-accent-400 to-purple-400 bg-clip-text text-transparent">Compliance</span>
              </h2>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Enterprise-grade security with full compliance certifications
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                { icon: Shield, title: 'GDPR Compliant', description: 'Full compliance with European data protection regulations' },
                { icon: Lock, title: 'Bank-Grade Encryption', description: 'AES-256 encryption for all data in transit and at rest' },
                { icon: Zap, title: 'HIPAA Ready', description: 'Meets healthcare industry security standards' },
              ].map((item, idx) => {
                const ItemIcon = item.icon
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: idx * 0.1 }}
                    className="bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-xl p-6"
                  >
                    <div className="w-12 h-12 rounded-lg bg-accent-500/20 flex items-center justify-center mb-4">
                      <ItemIcon className="w-6 h-6 text-accent-400" />
                    </div>
                    <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                    <p className="text-gray-300 text-sm">{item.description}</p>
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
            className="max-w-4xl mx-auto text-center bg-gradient-to-r from-accent-500/20 to-purple-500/20 backdrop-blur-sm border border-accent-500/30 rounded-2xl p-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Secure Your Documents Today
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Deploy our AI vision agents and transform your document management with advanced security and compliance.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center space-x-2 bg-gradient-to-r from-accent-500 to-purple-500 text-white px-8 py-4 rounded-lg font-semibold hover:shadow-2xl transition-all shadow-lg"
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
