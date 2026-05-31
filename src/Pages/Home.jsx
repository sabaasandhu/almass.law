import React from 'react'
import Layout from '../Component/Layout'
import Cards from '../Component/Cards'
import { motion } from 'framer-motion'

const Home = () => {
  return (
    <Layout>
      {/* Hero Section with Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="relative overflow-hidden"
      >
        {/* Background Image with Animation */}
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="relative h-[70vh] min-h-[500px]"
        >
          <img 
            src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
            alt="Law Firm Hero" 
            className="absolute inset-0 w-full h-full object-cover"
          />
          
          {/* Overlay with gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50" />
          
          {/* Animated Content */}
          <div className="relative z-10 h-full flex items-center">
            <div className="container mx-auto px-4 md:px-8">
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="max-w-2xl"
              >
                <motion.h1 
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  className="text-4xl md:text-6xl font-bold text-white mb-6"
                >
                  Expert Legal Solutions
                  <span className="block text-amber-400">For Your Success</span>
                </motion.h1>
                
                <motion.p
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7, duration: 0.8 }}
                  className="text-xl text-gray-200 mb-8"
                >
                  Trusted legal advisors with decades of experience in corporate, 
                  banking, family, and criminal law.
                </motion.p>
                
                <motion.div
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9, duration: 0.8 }}
                  className="flex flex-wrap gap-4"
                >
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-amber-500 text-black font-bold px-8 py-3 rounded-lg hover:bg-amber-600 transition-colors duration-300"
                  >
                    Free Consultation
                  </motion.button>
                  
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-transparent border-2 border-white text-white font-bold px-8 py-3 rounded-lg hover:bg-white/10 transition-colors duration-300"
                  >
                    Our Services
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </div>
          
          {/* Animated Scroll Indicator */}
          <motion.div
            animate={{ 
              y: [0, 10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatType: "loop"
            }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="flex flex-col items-center">
              <span className="text-white text-sm mb-2">Scroll Down</span>
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Quick Stats Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-16 bg-gray-900"
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: "33+", label: "Years Experience", delay: 0.1 },
              { number: "125+", label: "Projects Completed", delay: 0.2 },
              { number: "99%", label: "Client Satisfaction", delay: 0.3 },
              { number: "24/7", label: "Legal Support", delay: 0.4 }
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: stat.delay, duration: 0.6 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: stat.delay + 0.2, type: "spring", stiffness: 200 }}
                  viewport={{ once: true }}
                  className="inline-block mb-4"
                >
                  <div className="w-20 h-20 rounded-full border-4 border-amber-500 flex items-center justify-center">
                    <span className="text-2xl md:text-3xl font-bold text-white">{stat.number}</span>
                  </div>
                </motion.div>
                <h3 className="text-lg font-semibold text-white">{stat.label}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Original Cards Component */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Cards />
      </motion.div>

      {/* Why Choose Us Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-gray-100 dark:bg-neutral-800"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-amber-500 mb-4">
              Why Choose A.I.S Law Associates?
            </h2>
            <p className="text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              We combine legal expertise with personalized service to deliver exceptional results for our clients.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "⚖️",
                title: "Expert Legal Team",
                description: "Our lawyers have decades of combined experience in various legal fields."
              },
              {
                icon: "🤝",
                title: "Client-Centric Approach",
                description: "We prioritize your needs and work tirelessly to achieve your goals."
              },
              {
                icon: "🎯",
                title: "Proven Results",
                description: "Track record of successful cases and satisfied clients."
              }
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -10 }}
                viewport={{ once: true }}
                className="bg-white dark:bg-neutral-700 p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
              >
                <div className="text-5xl mb-6">{feature.icon}</div>
                <h3 className="text-xl font-bold text-black dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Testimonial Section with Animation */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-black"
      >
        <div className="container mx-auto px-4 md:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-center text-white mb-16"
          >
            Client Testimonials
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                quote: "A.I.S Law Associates provided exceptional service during my corporate legal matters. Highly recommended!",
                author: "John Smith",
                position: "CEO, TechCorp Inc."
              },
              {
                quote: "Professional, efficient, and always available when needed. Truly outstanding legal representation.",
                author: "Sarah Johnson",
                position: "Business Owner"
              },
              {
                quote: "Their expertise in banking law saved my company from significant financial loss. Thank you!",
                author: "Michael Chen",
                position: "Finance Director"
              }
            ].map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
                viewport={{ once: true }}
                className="bg-gray-900 p-8 rounded-xl"
              >
                <div className="text-amber-400 text-2xl mb-4">"</div>
                <p className="text-gray-300 mb-6 italic">
                  {testimonial.quote}
                </p>
                <div>
                  <h4 className="text-white font-bold">{testimonial.author}</h4>
                  <p className="text-amber-400">{testimonial.position}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Final CTA Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="py-20 bg-gradient-to-r from-amber-500 to-amber-600"
      >
        <div className="container mx-auto px-4 md:px-8 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold text-white mb-6"
          >
            Ready to Get Professional Legal Help?
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            viewport={{ once: true }}
            className="text-xl text-white mb-8 max-w-2xl mx-auto"
          >
            Contact us today for a free initial consultation and let us help you navigate your legal challenges.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-black text-white font-bold px-8 py-3 rounded-lg hover:bg-gray-900 transition-colors duration-300"
            >
              Contact Us Now
            </motion.a>
            
            <motion.a
              href="tel:+923009411228"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-white text-black font-bold px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300"
            >
              Call: 03009411228
            </motion.a>
          </motion.div>
        </div>
      </motion.div>
    </Layout>
  )
}

export default Home