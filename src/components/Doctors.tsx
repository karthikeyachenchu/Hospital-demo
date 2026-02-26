'use client'

import { motion } from 'framer-motion'
import { Star, MapPin, Calendar, ArrowRight } from 'lucide-react'
import { Card } from './ui/Card'

const doctors = [
  {
    name: 'Dr. Sarah Mitchell',
    specialty: 'Cardiologist',
    rating: 4.9,
    reviews: 234,
    location: 'Main Campus, Floor 3',
    image: 'https://images.unsplash.com/photo-1559839734-2b6b55badf4f?w=400&h=400&fit=crop&crop=face',
    available: true,
  },
  {
    name: 'Dr. James Anderson',
    specialty: 'Neurologist',
    rating: 4.8,
    reviews: 189,
    location: 'Neuro Center, Floor 2',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face',
    available: true,
  },
  {
    name: 'Dr. Emily Chen',
    specialty: 'Pediatrician',
    rating: 5.0,
    reviews: 312,
    location: 'Children\'s Wing, Floor 1',
    image: 'https://images.unsplash.com/photo-1594824476967-6c0b3e3c2b1e?w=400&h=400&fit=crop&crop=face',
    available: false,
  },
  {
    name: 'Dr. Michael Roberts',
    specialty: 'Orthopedic Surgeon',
    rating: 4.7,
    reviews: 156,
    location: 'Surgery Block, Floor 4',
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop&crop=face',
    available: true,
  },
]

export function Doctors() {
  return (
    <section id="doctors" className="section-padding bg-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-primary-100 rounded-full blur-3xl opacity-50 -translate-y-1/2" />
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-secondary-100 rounded-full blur-3xl opacity-50" />
      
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
            Our Team
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-6">
            Meet Our{' '}
            <span className="gradient-text">Expert Doctors</span>
          </h2>
          <p className="text-lg text-gray-600">
            Our team of highly qualified physicians is dedicated to providing 
            exceptional care with expertise and compassion.
          </p>
        </motion.div>

        {/* Doctors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {doctors.map((doctor, index) => (
            <motion.div
              key={doctor.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="h-full overflow-hidden p-0">
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={doctor.image}
                    alt={doctor.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-gray-900/60 to-transparent" />
                  
                  {/* Availability Badge */}
                  <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-medium ${
                    doctor.available 
                      ? 'bg-green-500 text-white' 
                      : 'bg-gray-500 text-white'
                  }`}>
                    {doctor.available ? 'Available' : 'Busy'}
                  </div>
                  
                  {/* Rating */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    <span className="text-sm font-semibold text-gray-900">{doctor.rating}</span>
                    <span className="text-xs text-gray-500">({doctor.reviews})</span>
                  </div>
                </div>
                
                {/* Content */}
                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900 mb-1">
                    {doctor.name}
                  </h3>
                  <p className="text-primary-600 font-medium text-sm mb-3">
                    {doctor.specialty}
                  </p>
                  <div className="flex items-center text-gray-500 text-sm mb-4">
                    <MapPin className="w-4 h-4 mr-1" />
                    {doctor.location}
                  </div>
                  <button className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Appointment
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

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
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-primary-600 bg-white border-2 border-primary-200 rounded-xl hover:bg-primary-50 hover:border-primary-300 transform hover:-translate-y-0.5 transition-all duration-200"
          >
            View All Doctors
            <ArrowRight className="w-5 h-5 ml-2" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
