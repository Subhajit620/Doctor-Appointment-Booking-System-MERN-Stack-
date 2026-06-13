import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const About = () => {
  return (

    <div className='px-4 sm:px-10 md:px-14 lg:px-28 py-10'>

      {/* Heading */}

      <div className='text-center text-2xl pt-10 text-gray-500'>

        <p>
          ABOUT <span className='text-gray-700 font-medium'>US</span>
        </p>

      </div>

      {/* About Section */}

      <div className='my-10 flex flex-col md:flex-row gap-12'>

        {/* Image */}

        <img
          className='w-full md:max-w-[360px] rounded-lg'
          src={assets.about_image}
          alt=""
        />

        {/* Content */}

        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Laboriosam culpa pariatur consequatur nam aut consequuntur
            unde eaque alias ea iure dolorum sint, eius, non tenetur.
          </p>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Laboriosam culpa pariatur consequatur nam aut consequuntur
            unde eaque alias ea iure dolorum sint, eius, non tenetur.
          </p>

          <b className='text-gray-800 text-base'>
            Our Vision
          </b>

          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Laboriosam culpa pariatur consequatur nam aut consequuntur
            unde eaque alias ea iure dolorum sint, eius, non tenetur.
          </p>

        </div>

      </div>

      {/* Why Choose Us */}

      <div className='text-xl my-4'>

        <p>
          WHY <span className='text-gray-700 font-semibold'>CHOOSE US</span>
        </p>

      </div>

      <div className='flex flex-col md:flex-row mb-20'>

        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>

          <b>Efficiency:</b>

          <p>
            Streamlined appointment scheduling that fits into your busy lifestyle.
          </p>

        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>

          <b>Convenience:</b>

          <p>
            Access to a network of trusted healthcare professionals in your area.
          </p>

        </div>

        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] hover:bg-blue-600 hover:text-white transition-all duration-300 text-gray-600 cursor-pointer'>

          <b>Personalization:</b>

          <p>
            Tailored recommendations and reminders to help you stay on top of your health.
          </p>

        </div>

      </div>

    </div>
  )
}

export default About