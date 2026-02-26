'use client'

import { motion } from 'framer-motion'
import { 
  Heart, 
  Brain, 
  Bone, 
  Eye, 
  Baby, 
  Stethoscope,
  Pill,
  Ambulance,
  ArrowRight
} from 'lucide-react'
import { Card } from './ui/Card'

const services = [
  {
    icon: Heart,
    title: 'Cardiology',
    description: 'Advanced cardiac care with state-of-the-art diagnostics and treatment for all heart conditions.',
    color: 'bg-red-100 text-red-600',
    delay: 0,
  },
  {
    icon: Brain,
    title: 'Neurology',
    description: 'Expert neurological care for brain and nervous system disorders with cutting-edge treatments.',
    color: 'bg-purple-100 text-purple-600',
    delay: 0.1,
  },
  {
    icon: Bone,
    title: 'Orthopedics',
    description: 'Comprehensive bone and joint care including sports medicine and joint replacement surgery.',
    color: 'bg-orange-100 text-orange-600',
    delay: 0.2,
  },
  {
    icon: Eye,
    title: 'Ophthalmology',
    description: 'Complete eye care services from routine exams to advanced surgical procedures.',
    color: 'bg-blue-100 text-blue-600',
    delay: 0.3,
  },
  {
    icon: Baby,
    title: 'Pediatrics',
    description: 'Specialized care for infants, children, and adolescents in a child-friendly environment.',
    color: 'bg-pink-100 text-pink-600',
    delay: 0.4,
  },
  {
    icon: Stethoscope,
    title: 'General Medicine',
    description: 'Comprehensive primary care services for overall health and wellness management.',
    color: 'bg-green-100 text-green-600',
    delay: 0.5,
  },
  {
    icon: Pill,
    title: 'Pharmacy',
    description: '24/7 in-house pharmacy with a wide range of medications and expert pharmacist consultation.',
    color: 'bg-teal-100 text-teal-600',
    delay: 0.6,
  },
  {
    icon: Ambulance,
    title: 'Emergency Care',
    description: 'Round-the-clock emergency services with rapid response teams and advanced life support.',
    color: 'bg-rose-100 text-rose-600',
    delay: 0.7,
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

export function Services() {
  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-gray-50 to-transparent" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-50 rounded-full blur-3xl opacity-50" />
      
      <div className="container-custom relative">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="inline-block px-4 py-2 bg-primary-100 text-primary-700 rounded-full text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
            Comprehensive Healthcare{' '}
            <span className="gradient-text">Solutions</span>
          </h2>
          <p className="text-lg text-gray-600">
            We offer a wide range of medical services with cutting-edge technology 
            and compassionate care to meet all your healthcare needs.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={itemVariants}>
              <Card className="h-full group">
                <div className={`w-14 h-14 ${service.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <a 
                  href="#" 
                  className="inline-flex items-center text-primary-600 font-medium text-sm hover:text-primary-700 transition-colors"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </a>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center mt-12"
        >
          <a 
            href="#" 
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-primary-600 to-primary-500 rounded-xl shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transform hover:-translate-y-0.5 transition-all duration-200"
          >
            View All Services
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
