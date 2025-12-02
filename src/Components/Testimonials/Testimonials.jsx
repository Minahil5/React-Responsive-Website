import React, { useRef } from 'react';
import './Testimonials.css';
import next_icon from '../../assets/next-icon.png';
import back_icon from '../../assets/back-icon.png';
import user_1 from '../../assets/user-1.png';
import user_2 from '../../assets/user-2.png';
import user_3 from '../../assets/user-3.png';
import user_4 from '../../assets/user-4.png';

function Testimonials() {

    const slider = useRef();
    let tx = 0;

    const slideForward = () => {
        if (tx > -50) {
            tx -= 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }
    const slideBackward = () => {
        if (tx < 0) {
            tx += 25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
    }

    return (
        <div className='testimonials' id='testimonials' data-aos="fade-up">
            <img src={back_icon} className='back-btn' alt="Back" onClick={slideBackward} />
            <img src={next_icon} className='next-btn' alt="Next" onClick={slideForward} />

            <div className="slider">
                <ul ref={slider}>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_1} alt="User 1" />
                                <div>
                                    <h3>William Jackson 1</h3>
                                    <span>Edusity, USA </span>
                                    <p>Choosing to pursue my degree at
                                        Edusity was one of the best
                                        decisions I've ever made.
                                        The supportive community,
                                        state-of-the-art facilities,
                                        and commitment to academic excellence have truly exceeded my expectations.</p>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_2} alt="User 2" />
                                <div>
                                    <h3>William Jackson 2</h3>
                                    <span>Edusity, USA </span>
                                    <p>Choosing to pursue my degree at
                                        Edusity was one of the best
                                        decisions I've ever made.
                                        The supportive community,
                                        state-of-the-art facilities,
                                        and commitment to academic excellence have truly exceeded my expectations.</p>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_3} alt="User 3" />
                                <div>
                                    <h3>William Jackson 3</h3>
                                    <span>Edusity, USA </span>
                                    <p>Choosing to pursue my degree at
                                        Edusity was one of the best
                                        decisions I've ever made.
                                        The supportive community,
                                        state-of-the-art facilities,
                                        and commitment to academic excellence have truly exceeded my expectations.</p>
                                </div>
                            </div>
                        </div>
                    </li>
                    <li>
                        <div className="slide">
                            <div className="user-info">
                                <img src={user_4} alt="User 4" />
                                <div>
                                    <h3>William Jackson 4</h3>
                                    <span>Edusity, USA </span>
                                    <p>Choosing to pursue my degree at
                                        Edusity was one of the best
                                        decisions I've ever made.
                                        The supportive community,
                                        state-of-the-art facilities,
                                        and commitment to academic excellence have truly exceeded my expectations.</p>
                                </div>
                            </div>
                        </div>
                    </li>
                </ul>
            </div>
        </div >
    )
}

export default Testimonials;
