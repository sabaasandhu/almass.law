import React from 'react'
import Layout from '../Component/Layout'
import { motion } from 'framer-motion'

const About = () => {
  const stats = [
    { value: "33+ Years", label: "Influencing Digital Landscapes Together" },
    { value: "125+ Projects", label: "Excellence Achieved Through Success" },
    { value: "26+ Awards", label: "Our Dedication to Innovation Wins Understanding" },
    { value: "99% Happy Clients", label: "Mirrors our Focus on Client Satisfaction." }
  ]

  return (
    <Layout>
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="py-24 relative bg-gray-100 dark:bg-neutral-800"
      >
        <div className="w-full max-w-7xl px-4 md:px-5 lg:px-5 mx-auto">
          <div className="w-full justify-start items-center xl:gap-12 gap-10 grid lg:grid-cols-2 grid-cols-1">
            <motion.div 
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="w-full flex-col justify-center lg:items-start items-center gap-10 inline-flex"
            >
              <div className="w-full flex-col justify-center items-start gap-8 flex">
                <div className="flex-col lg:items-start items-center gap-4 flex">
                  <motion.h6 
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-black text-4xl font-semibold font-manrope"
                  >
                    About Us
                  </motion.h6>
                  <div className="w-full flex-col justify-start lg:items-start items-center gap-3 flex">
                    <motion.h2 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4 }}
                      className="text-amber-500 text-4xl font-bold font-manrope leading-normal lg:text-start text-center"
                    >
                      The Tale of Our Achievement Story
                    </motion.h2>
                    <motion.p 
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="text-gray-500 text-base font-normal leading-relaxed lg:text-start text-center"
                    >
                      Our achievement story is a testament to teamwork and perseverance. Together, we've
                      overcome challenges, celebrated victories, and created a narrative of progress and
                      success.
                    </motion.p>
                  </div>
                </div>
                <div className="w-full flex-col justify-center items-start gap-6 flex">
                  <div className="w-full justify-start items-center gap-8 grid md:grid-cols-2 grid-cols-1">
                    {stats.slice(0, 2).map((stat, index) => (
                      <motion.div 
                        key={index}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.6 + index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="w-full h-full p-3.5 rounded-xl border border-gray-200 hover:border-gray-400 transition-all duration-700 ease-in-out flex-col justify-start items-start gap-2.5 inline-flex cursor-pointer"
                      >
                        <h4 className="text-gray-900 text-2xl font-bold font-manrope leading-9">{stat.value}</h4>
                        <p className="text-gray-500 text-base font-normal leading-relaxed">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                  <div className="w-full h-full justify-start items-center gap-8 grid md:grid-cols-2 grid-cols-1">
                    {stats.slice(2).map((stat, index) => (
                      <motion.div 
                        key={index + 2}
                        initial={{ y: 30, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        whileHover={{ scale: 1.05 }}
                        className="w-full p-3.5 rounded-xl border border-gray-200 hover:border-gray-400 transition-all duration-700 ease-in-out flex-col justify-start items-start gap-2.5 inline-flex cursor-pointer"
                      >
                        <h4 className="text-gray-900 text-2xl font-bold font-manrope leading-9">{stat.value}</h4>
                        <p className="text-gray-500 text-base font-normal leading-relaxed">{stat.label}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
              <motion.button 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="sm:w-fit w-full group px-3.5 py-2 bg-black hover:bg-gray-800 rounded-lg shadow-[0px_1px_2px_0px_rgba(16,_24,_40,_0.05)] transition-all duration-700 ease-in-out justify-center items-center flex"
              >
                <span className="px-1.5 text-amber-600 text-sm font-medium leading-6 group-hover:-translate-x-0.5 transition-all duration-700 ease-in-out">
                  Read More
                </span>
                <svg className="group-hover:translate-x-0.5 transition-all duration-700 ease-in-out" xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 18 18" fill="none">
                  <path d="M6.75265 4.49658L11.2528 8.99677L6.75 13.4996" stroke="#4F46E5" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </motion.button>
            </motion.div>
            
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="w-full lg:justify-start justify-center items-start flex"
            >
              <div className="sm:w-[564px] w-full sm:h-[646px] h-full sm:bg-gray-100 rounded-3xl sm:border border-gray-200 relative overflow-hidden">
                <motion.img 
                  initial={{ scale: 1.1 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.7 }}
                  whileHover={{ scale: 1.05 }}
                  className="sm:mt-5 sm:ml-5 w-full h-full rounded-3xl object-cover"
                  src="about.jpg" 
                  alt="About Us image" 
                />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </Layout>
  )
}

export default About 
