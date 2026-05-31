import React, { useState } from 'react'
import Layout from '../Component/Layout'
import { motion } from 'framer-motion'

const Services = () => {
  const [services] = useState([
    {
      id: 1,
      title: "Banking Law and Tax Matters",
      description: "Experience and expertise in banking and finance law. Covers the regulations that govern financial institutions, including customer disputes, complaints, and litigation. Banking law attorneys also provide advice on regulatory compliance.",
      details: [
        "Accepting deposits",
        "Making loans",
        "Individual retirement accounts (IRAs)",
        "Certificates of deposit (CDs)",
        "Currency exchange",
        "Safe deposit boxes",
        "Mobile banking"
      ]
    },
    {
      id: 2,
      title: "Civil Corporate and Family Matters",
      description: "We provide comprehensive legal services for civil, corporate, and family matters including adoption, child support, spousal maintenance, divorce, company formation, mediation, arbitration, and legal aid.",
      details: [
        "Adoption processes",
        "Child support enforcement",
        "Divorce proceedings",
        "Company formation & documentation",
        "Mediation & arbitration",
        "Civil dispute resolution"
      ]
    },
    {
      id: 3,
      title: "Criminal Matters",
      description: "Expert legal representation in criminal cases including bail applications, plea guidance, and court representation. Access to duty lawyers for free legal advice and representation when needed.",
      details: [
        "Criminal defense representation",
        "Bail applications",
        "Plea negotiations",
        "Court appearances",
        "Legal advice & consultation",
        "Appeal processes"
      ]
    }
  ])

  const [expandedService, setExpandedService] = useState(null)

  const toggleService = (id) => {
    setExpandedService(expandedService === id ? null : id)
  }

  return (
    <Layout>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="relative h-56 w-full">
          <motion.img 
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.7 }}
            src="tt.jpg" 
            alt="Background Image" 
            className="absolute inset-0 w-full h-full p-5 object-cover filter blur-sm" 
          />
          <div className="absolute inset-0 bg-black bg-opacity-50" />
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <h1 className="text-4xl text-amber-500 font-bold">OUR SERVICES</h1>
            <p className="text-xl text-amber-700 mt-4">"Your Case, Our Commitment"</p>
          </motion.div>
        </div>

        <section className="services py-20 text-center px-4 sm:px-10 bg-gray-100 dark:bg-neutral-800">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 max-w-7xl mx-auto"
          >
            {services.map((service, index) => (
              <motion.div 
                key={service.id}
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -10 }}
                className="service bg-amber-500 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105"
              >
                <h3 className="text-2xl font-semibold mb-4 text-black">{service.title}</h3>
                <div className="text-gray-800 mb-4 text-left">
                  <p className="mb-3">{service.description}</p>
                  
                  {expandedService === service.id && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="mt-4"
                    >
                      <h4 className="font-semibold mb-2 text-black">Key Services:</h4>
                      <ul className="list-disc list-inside space-y-1">
                        {service.details.map((detail, idx) => (
                          <li key={idx} className="text-sm">{detail}</li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </div>
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleService(service.id)}
                  className="bg-black text-amber-500 py-2 px-6 rounded-full hover:bg-gray-900 transition-colors duration-300"
                >
                  {expandedService === service.id ? "Show Less" : "Learn More"}
                </motion.button>
              </motion.div>
            ))}
          </motion.div>

          {/* Additional Info Section */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mt-20 max-w-4xl mx-auto bg-white dark:bg-neutral-700 p-8 rounded-xl shadow-lg"
          >
            <h2 className="text-3xl font-bold text-amber-500 mb-6">Why Choose Our Legal Services?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">Experienced Team</h3>
                <p className="text-gray-600 dark:text-gray-300">Decades of combined legal experience</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">24/7 Support</h3>
                <p className="text-gray-600 dark:text-gray-300">Round-the-clock legal assistance</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <h3 className="font-bold text-lg mb-2">Client-Focused</h3>
                <p className="text-gray-600 dark:text-gray-300">Personalized legal strategies</p>
              </div>
            </div>
          </motion.div>
        </section>
      </motion.div>
    </Layout>
  )
}

export default Services