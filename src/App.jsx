import React, { useState, useEffect } from "react";
import Navbar from "./Components/Navbar/Navbar";
import Hero from "./Components/Hero/Hero";
import Program from "./Components/Program/Program";
import Title from "./Components/Title/Title";
import "./App.css";
import About from "./Components/About/About";
import Campus from "./Components/Campus/Campus";
import Testimonials from "./Components/Testimonials/Testimonials";
import Contact from "./Components/Contact/Contact";
import Footer from "./Components/Footer/Footer";
import VideoPlayer from "./Components/VideoPlayer/VideoPlayer";
import Cursor from "./Components/Cursor/Cursor";
import AOS from 'aos';
import 'aos/dist/aos.css';

function App() {
    const [playState, setPlayState] = useState(false);

    useEffect(() => {
        AOS.init({
            duration: 1000,
            offset: 200,
        });
    }, []);

    return (
        <div className="app">
            <Cursor />
            <Navbar />
            <Hero />

            <div className="container">
                <Title subTitle="OUR PROGRAM" title="What We Offer" />
                <Program />

                <About setPlayState={setPlayState} />

                <Title subTitle="Gallery" title="Campus Photos" />
                <Campus />

                <Title subTitle="TESTIMONIALS" title="What Student Says" />
                <Testimonials />

                <Title subTitle="CONTACT US" title="Get In Touch" />
                <Contact />

                <Footer />
            </div>

            {/* Video Player Popup */}
            <VideoPlayer playState={playState} setPlayState={setPlayState} />
        </div>
    );
}

export default App;
