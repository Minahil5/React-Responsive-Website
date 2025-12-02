import React from 'react'
import './Hero.css'
import arrow_btn from '../../assets/arrow_btn.svg'

const Hero = () => {
    return (
        <div className='hero container' id='hero'>
            <div className='hero-text' data-aos="fade-up">
                <h1>We Ensure better education for a better world</h1>
                <p>Our cutting-edge curriculum is designed to empower students with the knowledge, skills, and experiences needed to excel in the dynamic field of education</p>
                <button className='btn'>Explore more <img src={arrow_btn} alt="" /></button>
            </div>
        </div>
    )
}

export default Hero