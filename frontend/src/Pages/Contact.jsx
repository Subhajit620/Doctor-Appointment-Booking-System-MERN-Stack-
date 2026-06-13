import React from 'react'
import { assets } from '../assets/assets_frontend/assets'

const Contact = () => {
  return (

    <div className='px-4 sm:px-10 md:px-14 lg:px-28 py-10'>

      {/* Heading */}

      <div className='text-center text-2xl pt-10 text-gray-500'>

        <p>
          CONTACT <span className='text-gray-700 font-medium'>US</span>
        </p>

      </div>

      {/* Contact Section */}

      <div className='my-12 flex flex-col md:flex-row gap-10 items-center'>

        {/* Image */}

        <img
          className='w-full md:max-w-[420px] rounded-lg'
          src={assets.contact_image}
          alt=""
        />

        {/* Contact Details */}

        <div className='flex flex-col justify-center items-start gap-6'>

          <div>

            <p className='font-semibold text-lg text-gray-700'>
              OUR OFFICE
            </p>

            <p className='text-gray-500 mt-2'>
              54709 Willms Station <br />
              Suite 350, Washington, USA
            </p>

          </div>

          <div>

            <p className='text-gray-500'>
              Tel: +1 (555) 123-4567
            </p>

            <p className='text-gray-500'>
              Email: greatstackdev@gmail.com
            </p>

          </div>

          <div>

            <p className='font-semibold text-lg text-gray-700'>
              CAREERS AT PRESCRIPTO
            </p>

            <p className='text-gray-500 mt-2'>
              Learn more about our teams and job openings.
            </p>

          </div>

          {/* Button */}

          <button className='border border-black px-8 py-4 text-sm hover:bg-black hover:text-white transition-all duration-500'>
            Explore Jobs
          </button>

        </div>

      </div>

      {/* Contact Form */}

      <div className='bg-gray-50 rounded-xl p-8 shadow-sm mt-16'>

        <h2 className='text-2xl font-semibold text-gray-700 text-center mb-8'>
          Send Us a Message
        </h2>

        <form className='flex flex-col gap-5 max-w-2xl mx-auto'>

          <input
            className='border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500'
            type="text"
            placeholder='Your Name'
          />

          <input
            className='border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500'
            type="email"
            placeholder='Your Email'
          />

          <input
            className='border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500'
            type="text"
            placeholder='Subject'
          />

          <textarea
            className='border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 resize-none'
            rows="6"
            placeholder='Write your message...'
          ></textarea>

          <button
            type='submit'
            className='bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-all duration-300'
          >
            Send Message
          </button>

        </form>

      </div>

    </div>
  )
}

export default Contact