import React from 'react'


const Cards = () => {
  return (

  

<section className="hero-bg h-screen relative flex items-center justify-center text-white ">
  {/* Overlay */}
  <div className="absolute inset-0 bg-black opacity-50" />
  {/* Content */}
  <div className="relative z-10 max-w-3xl text-center fade-in">
    <h1 className="text-4xl md:text-6xl font-bold mb-6 text-amber-500 ml-10 shadow-lg transform hover:scale-110 transition-transform duration-300 ">welcome to our website</h1>
    <h3 className='text-2xl md:text-3xl text-black underline font-bold ml-10  '>ALMAS ARIF SANDHU ADVOCATE</h3>
    <p className="text-lg md:text-xl mb-8 text-black ml-10">
      Providing professional legal services to safeguard your rights and ensure justice.
    </p>
    <a href="#" className="inline-block bg-amber-600 px-6 py-3 rounded-lg text-black font-semibold hover:bg-blue-700 transition duration-300">
      Schedule a Consultation
    </a>
  </div>
  {/* Cards */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center">
    <div className="aspect-w-16 aspect-h-6 md:aspect-h-14 overflow-hidden bg-gray-100 rounded-2xl dark:bg-neutral-800">
      <img className="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out object-cover rounded-2xl" src="almas.jpg" alt="Card Image" />
    </div>
    <div className="aspect-w-16 aspect-h-6 md:aspect-h-14 overflow-hidden bg-gray-100 rounded-2xl dark:bg-neutral-800">
      <img className="group-hover:scale-105 group-focus:scale-105 transition-transform duration-500 ease-in-out object-cover rounded-2xl"/>
  </div>
</div>
</section>


  )
}

export default Cards
