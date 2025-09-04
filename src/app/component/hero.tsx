"use client"

import Image from "next/image";
import { useState, useEffect } from "react";
import TypewriterComponent from "typewriter-effect";


const images = ["/logodegesign.png", "/fact.png", "/car.png"]; // Add your image paths

const Home = () => {
  const [currentImage, setCurrentImage] = useState
  (0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false); // Start fade out
      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % images.length);
        setFade(true); // Start fade in
      }, 1000); // Match with the duration of transition
    }, 5000); // Change every 5s

    return () => clearInterval(interval);
},[]);

    return (
      
      <div className="relative w-full h-screen overflow-hidden">
        {/* Background image fade transition */}
      <div className="absolute inset-0 transition-opacity duration-100000 ease-in-out">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
            fade ? "opacity-100" : "opacity-30"
          }`}
          style={{ backgroundImage:` url(${images[currentImage]})` }}
        />
        <div className="absolute inset-0 bg-black/40" />
        </div>
        
        {/* text on the image */}
        <div className="relative z-10 flex flex-col items-center justify-center text-white text-center h-full px-4 py-24 sm:py-32 md:py-36 space-y-6 sm:space-y-8 md:space-y-10">
        <div className="space-y-4 sm:space-y-5 md:space-y-6">
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Exclusive Wheels
          </h1>
          <div className="text-sm sm:text-base md:text-xl font-light text-zinc-200 max-w-2xl mx-auto">
            We make your dream car get to you
          </div>
          <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-semibold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-200">
            <TypewriterComponent
              options={{
                strings: [
                  "Drive your Ambition.",
                  "Rev up your Dream Car.",
                  "Shift into Success.",
                  "Fuel Your Passion.",
                  "Specialized cleaning.",
                  "Accelerate to Excellence.",
                  "Unleash the Drive.",
                ],
                autoStart: true,
                loop: true,
              }}
            />
          </div>
        </div>
        </div>
        </div>
    );
  };

  export default Home



