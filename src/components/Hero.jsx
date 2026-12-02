import React from 'react'
import img from '../assets/images/profile.img.jpeg'
import RotatingText from './RotatingText'

function Hero() {
  return (
    <div className="bg-gray-400 min-h-screen w-full max-w-full">
        <div className="flex min-w-0 flex-col md:flex-row">
                <div className="min-h-[50vh] w-full min-w-0 font-mono p-4 text-center flex justify-center items-center md:h-screen md:w-1/2">
                    <div className="flex w-full min-w-0 flex-col items-center gap-4">
                        <h1 className="text-4xl font-bold font-serif">Hariprasath M</h1>
                        <p className="w-full break-words">
                            <span className="font-bold ">Full Stack Developer & AI-Integrated Engineer</span>
                            <br />
                            Full Stack & AI Engineer crafting high-performance MERN & Python web applications, intelligent automation, and scalable real-time systems.
                        </p>
                        <RotatingText
                            texts={['React', 'Bits', 'Is', 'Cool!']}
                            effect="slide"
                            direction="up"
                            highlight
                            highlightColor="#a855f7"
                            staggerFrom="last"
                            staggerDuration={0.025}
                            splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                            rotationInterval={2000}
                            splitBy="characters"
                            blur={0}
                            auto
                            loop
                            pauseOnHover={false}
                        />
                    </div>
                </div>
                    
            <div className="h-[50vh] w-full min-w-0 md:h-screen md:w-1/2">
                        <img className="h-full w-full max-w-full object-contain center p-4 m-auto active:scale-105 transition duration-500" src={img} alt="image" />
            </div>
        </div>
        
    </div>
  )
}

export default Hero