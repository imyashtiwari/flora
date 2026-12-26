import React from 'react'
import './NewsLetter.css'
const NewsLetter = () => {
  return (
    <div className='newsletter'>
      <h1>
        Get Exclusive & New Offer's Directly on Your E-mail
      </h1>
      <p>
        Subscribe to our News Letter and alway's stay updated 😉
      </p>
      <div>
        <input type="email" placeholder='Enter Your Email ID'/>
        <button>
            Subscribe
        </button>
      </div>
    </div>
  )
}

export default NewsLetter
