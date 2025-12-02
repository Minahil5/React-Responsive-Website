import React, { useState } from "react";
import "./Contact.css";

import msg_icon from "../../assets/msg-icon.png";
import mail_icon from "../../assets/mail-icon.png";
import phone_icon from "../../assets/phone-icon.png";
import location_icon from "../../assets/location-icon.png";
import white_arrow from "../../assets/white-arrow.png";

function Contact() {
    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending...");

        const formData = new FormData(event.target);
        formData.append("access_key", "67c9488b-2c65-4615-a60c-1b54bca2c46e");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData,
        });

        const data = await response.json();

        if (data.success) {
            setResult("Form Submitted Successfully!");
            event.target.reset();
        } else {
            setResult("Something went wrong!");
        }
    };

    return (
        <div className="contact" id='contact'>
            <div className="contact-col" data-aos="fade-right">
                <h3>
                    Send us a message <img src={msg_icon} alt="" />
                </h3>

                <p>
                    Feel free to reach out through the contact form or find our contact
                    information below. Your feedback, questions, and suggestions are
                    important to us.
                </p>

                <ul>
                    <li>
                        <img src={mail_icon} alt="email" />
                        Contact@Nextstac.com
                    </li>

                    <li>
                        <img src={phone_icon} alt="phone" />
                        +92 311 4102481
                    </li>

                    <li>
                        <img src={location_icon} alt="location" />
                        DHA PHASE 8, Near Jumpo Jump <br /> Lahore, Pakistan
                    </li>
                </ul>
            </div>

            <div className="contact-col" data-aos="fade-left">
                <form onSubmit={onSubmit}>
                    <label>Your Name</label>
                    <input type="text" name="name" placeholder="Enter Your Name" required />

                    <label>Phone Number</label>
                    <input
                        type="tel"
                        name="phone"
                        placeholder="Enter your mobile number"
                        required
                    />

                    <label>Write your message here</label>
                    <textarea
                        name="message"
                        rows="6"
                        placeholder="Enter your message"
                        required
                    ></textarea>

                    <button type="submit" className="btn dark-btn">
                        Submit Now <img src={white_arrow} alt="" />
                    </button>
                </form>

                <span>{result}</span>
            </div>
        </div>
    );
}

export default Contact;
