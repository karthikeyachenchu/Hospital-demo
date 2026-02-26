'use client'

import { motion } from 'framer-motion'
import { Award, Heart, Shield, Users, CheckCircle2, ArrowRight } from 'lucide-react'

const features = [
  'JCI Accredited Hospital',
  'State-of-the-art Equipment',
  '24/7 Emergency Services',
  'Expert Medical Team',
  'Patient-Centered Care',
  'Affordable Treatment Plans',
]

const stats = [
  { icon: Award, value: '25+', label: 'Years of Excellence' },
  { icon: Users, value: '150+', label: 'Expert Doctors' },
  { icon: Heart, value: '100K+', label: 'Patients Served' },
  { icon: Shield, value: '99%', label: 'Success Rate' },
]

export function About() {
  return (
    <section id="about" className="section-padding bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-primary-50 to-transparent" />

      <div className="container-custom relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/images/hospital-facility.jpg"
                  alt="Modern Hospital Facility"
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 to-transparent" />
              </div>

              {/* Floating Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="absolute -bottom-8 -right-8 bg-white rounded-2xl p-6 shadow-xl"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center">
                    <Award className="w-7 h-7 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-900">A+</div>
                    <div className="text-sm text-gray-500">Hospital Rating</div>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-primary-200 rounded-full opacity-50 blur-2xl" />
              <div className="absolute -bottom-4 left-1/4 w-32 h-32 bg-secondary-200 rounded-full opacity-50 blur-2xl" />
            </div>
          </motion.div>

          {/* Content Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
              About Us
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
              Providing{' '}
              <span className="gradient-text">Exceptional</span>{' '}
              Healthcare Since 1999
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              MedCare Hospital has been at the forefront of medical excellence for over
              two decades. Our commitment to patient care, combined with cutting-edge
              technology and world-class physicians, makes us a trusted name in healthcare.
            </p>
            <p className="text-gray-600 mb-8">
              We believe in treating every patient with dignity, respect, and compassion.
              Our multidisciplinary approach ensures comprehensive care tailored to each
              patient's unique needs.
            </p>

            {/* Features List */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-primary-600 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* CTA Button */}
            <a
              href="#"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transform hover:-translate-y-0.5 transition-all duration-200"
            >
              Learn More About Us
              <ArrowRight className="w-5 h-5 ml-2" />
            </a>
          </motion.div>
        </div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * index }}
              className="text-center p-6 bg-gray-50 rounded-2xl"
            >
              <stat.icon className="w-8 h-8 text-primary-600 mx-auto mb-3" />
              <div className="text-3xl font-bold text-gray-900 mb-1">{stat.value}</div>
              <div className="text-sm text-gray-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
