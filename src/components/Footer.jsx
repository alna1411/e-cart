import { faFacebook, faGithub, faInstagram, faLinkedin, faTwitter } from '@fortawesome/free-brands-svg-icons'
import { faArrowRight, faPhone, faTruckFast } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'

function Footer() {
  return (
    <>
      <footer className='bg-violet-800 text-white px-10 py-10 mt-10'>
        <div className='grid grid-cols-1 md:grid-cols-4 gap-8'>
          <div>
            <h3 className='text-2xl font-bold mb-3 flex items-center'><FontAwesomeIcon icon={faTruckFast} className='me-2' />Daily Cart</h3>
            <p className='text-sm leading-6'>Designed and built with all the love in the world by the Luminar team with the help of our contributors.<br />Code licensed Luminar,docs CC BY 3.0<br />Currently v5.3.2.</p>
          </div>
          <div>
            <h4 className='text-xl font-semibold mb-3'>Links</h4>
            <ul className='space-y-2 text-sm'>
              <li><a href='/' className='hover:underline'>Home Page</a></li>
              <li><a href='/wishlist' className='hover:underline'>Wishlist Page</a></li>
              <li><a href='/cart' className='hover:underline'>Cart Page</a></li>
            </ul>
          </div>
          <div>
            <h4 className='text-xl font-semibold mb-3 '>Guides</h4>
            <ul className='space-y-2 text-sm'>
              <li><a href='#' className='hover:underline'>React</a></li>
              <li><a href='#' className='hover:underline'>React Bootstrap</a></li>
              <li><a href='#' className='hover:underline'>React Router</a></li>
            </ul>
          </div>
          <div>
            <h4 className='text-xl font-semibold mb-3'>Contact Us</h4>
            <div className='flex items-center mb-3'>
              <input type='text' placeholder='Enter your email here' className='p-2 rounded-l-md text-white w-full' />
              <button className='p-3 rounded-r-md text-white'><FontAwesomeIcon icon={faArrowRight} /></button>
            </div>
            <div className='flex space-x-4 text-xl'>
              <a href='#'><FontAwesomeIcon icon={faTwitter} /></a>
              <a href='#'><FontAwesomeIcon icon={faInstagram} /></a>
              <a href='#'><FontAwesomeIcon icon={faFacebook} /></a>
              <a href='#'><FontAwesomeIcon icon={faLinkedin} /></a>
              <a href='#'><FontAwesomeIcon icon={faGithub} /></a>
              <a href='#'><FontAwesomeIcon icon={faPhone} /></a>
            </div>
          </div>
        </div>
        <div className="text-center mt-10 border-t border-violet-600 pt-5 text-sm">
          Copyright © May 2025 Batch, <span className="font-semibold">Daily Cart</span>. Built with React Redux.
        </div>

      </footer>
    </>
  )
}

export default Footer