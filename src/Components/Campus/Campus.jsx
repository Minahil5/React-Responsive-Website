import React from 'react'
import './Campus.css'
import gallery_1 from '../../assets/gallery-1.png'
import gallery_2 from '../../assets/gallery-2.png'
import gallery_3 from '../../assets/gallery-3.png'
import gallery_4 from '../../assets/gallery-4.png'
import white_arrow from '../../assets/white-arrow.png'
function Campus() {
    return (
        <div className='campus' id='campus'>
            <div className="gallery">
                <img src={gallery_1} alt="" data-aos="fade-up" />
                <img src={gallery_2} alt="" data-aos="fade-up" data-aos-delay="100" />
                <img src={gallery_3} alt="" data-aos="fade-up" data-aos-delay="200" />
                <img src={gallery_4} alt="" data-aos="fade-up" data-aos-delay="300" />
            </div>
            <button className='btn dark-btn'>See more here <img src={white_arrow} alt="" /></button>

        </div>
    )
}

export default Campus