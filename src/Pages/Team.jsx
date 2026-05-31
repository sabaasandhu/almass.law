import React, { useState } from 'react'
import Layout from '../Component/Layout'
import { motion } from 'framer-motion'

const Team = () => {
  const [teamMembers] = useState([
    {
      id: 1,
      name: "Almas Arif Sandhu",
      position: "Advocate High Court",
      description: "Specially deals in corporate laws, banking Laws and Tax matters",
      image: "almas.jpg",
      phone: "03009411228",
      email: "almas_ch@yahoo.com",
      expertise: ["Corporate Law", "Banking Law", "Tax Matters"]
    },
    {
      id: 2,
      name: "Imran Server",
      position: "Family Law Expert",
      description: "Specially deals civil corporate and family matters.",
      image: "imran.jpg",
      phone: "03008440777",
      email: "imran@example.com",
      expertise: ["Family Law", "Civil Law", "Corporate Law"]
    },
    {
      id: 3,
      name: "Sajid Wali",
      position: "Expert in Criminal matters",
      description: "Specially deals in Criminal matters.",
      image: "sajjid.jpg",
      phone: "03001234567",
      email: "sajid@example.com",
      expertise: ["Criminal Law", "Litigation", "Legal Defense"]
    }
  ])

  const [activeMember, setActiveMember] = useState(null)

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
            src="dd1.jpg"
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
            <h1 className="text-4xl text-amber-500 font-bold">MEET OUR TEAM</h1>
            <p className="text-xl text-amber-700 mt-4">
              The fastest way to change yourself is to hang out with people who are already the way you want to be
            </p>
          </motion.div>
        </div>

        {/* Team Section */}
        <section className="team py-20 text-center px-4 sm:px-10 bg-gray-100 dark:bg-neutral-800">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="max-w-7xl mx-auto"
          >
            <h2 className="text-3xl font-bold text-black dark:text-white mb-12">
              Our Legal Experts
            </h2>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.map((member, index) => (
                <motion.div
                  key={member.id}
                  initial={{ y: 50, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.1 * index }}
                  whileHover={{ y: -10 }}
                  onMouseEnter={() => setActiveMember(member.id)}
                  onMouseLeave={() => setActiveMember(null)}
                  className="team-member bg-amber-500 p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 relative overflow-hidden"
                >
                  {/* Profile Image */}
                  <motion.div
                    className="relative mx-auto mb-6"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg">
                      <img
                        src={member.image}
                        alt={member.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.onerror = null
                          e.target.src = "https://via.placeholder.com/128"
                        }}
                      />
                    </div>
                    
                    {/* Expertise Badges */}
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: activeMember === member.id ? 1 : 0, y: activeMember === member.id ? 0 : 20 }}
                      className="absolute -bottom-2 left-0 right-0 flex justify-center space-x-2"
                    >
                      {member.expertise.map((exp, idx) => (
                        <span
                          key={idx}
                          className="bg-black text-amber-500 text-xs px-2 py-1 rounded-full"
                        >
                          {exp}
                        </span>
                      ))}
                    </motion.div>
                  </motion.div>

                  {/* Member Info */}
                  <h3 className="text-2xl font-semibold mb-2 text-black">{member.name}</h3>
                  <p className="text-xl text-gray-800 mb-3">{member.position}</p>
                  <p className="text-gray-700 mb-6">{member.description}</p>

                  {/* Contact Info */}
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: activeMember === member.id ? "auto" : 0, opacity: activeMember === member.id ? 1 : 0 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-center space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                        </svg>
                        <span className="text-gray-700">{member.phone}</span>
                      </div>
                      <div className="flex items-center justify-center space-x-2">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <span className="text-gray-700">{member.email}</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Social Links */}
                  <div className="flex justify-center space-x-4 mt-6">
                    {['facebook', 'twitter', 'linkedin'].map((social) => (
                      <motion.a
                        key={social}
                        href="#"
                        whileHover={{ scale: 1.2, y: -5 }}
                        whileTap={{ scale: 0.9 }}
                        className="text-gray-700 hover:text-black transition-colors duration-300"
                      >
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          {social === 'facebook' && (
                            <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
                          )}
                          {social === 'twitter' && (
                            <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />
                          )}
                          {social === 'linkedin' && (
                            <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                          )}
                        </svg>
                      </motion.a>
                    ))}
                  </div>

                  {/* Schedule Consultation Button */}
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-6 w-full bg-black text-amber-500 py-2 px-4 rounded-lg hover:bg-gray-900 transition-colors duration-300 font-semibold"
                  >
                    Schedule Consultation
                  </motion.button>
                </motion.div>
              ))}
            </div>

            {/* Team Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="mt-20 grid grid-cols-1 md:grid-cols-4 gap-8"
            >
              {[
                { value: "33+", label: "Years Experience" },
                { value: "1000+", label: "Cases Handled" },
                { value: "99%", label: "Success Rate" },
                { value: "24/7", label: "Client Support" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="text-center p-6 bg-white dark:bg-neutral-700 rounded-xl shadow-lg"
                >
                  <div className="text-3xl font-bold text-amber-500 mb-2">{stat.value}</div>
                  <div className="text-gray-600 dark:text-gray-300">{stat.label}</div>
                </motion.div>
              ))}
            </motion.div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-20 text-center"
            >
              <h3 className="text-2xl font-bold text-black dark:text-white mb-4">
                Need Legal Assistance?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                Our team of experienced lawyers is ready to help you with any legal matter.
                Contact us today for a free consultation.
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-amber-500 text-black font-bold py-3 px-8 rounded-lg hover:bg-amber-600 transition-colors duration-300"
              >
                Get Free Consultation
              </motion.button>
            </motion.div>
          </motion.div>
        </section>
      </motion.div>
    </Layout>
  )
}

export default Team