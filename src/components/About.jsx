import React from 'react'

function About() {
  return (
         <div className="bg-gray-900 min-h-screen h-auto w-full max-w-full min-w-0 flex flex-col items-center p-2 gap-4">

        <div className="bg-blue-300 w-24 p-2 rounded-lg text-center hover:bg-red-300 transition duration-500 hover:scale-105">
            About
        </div>

        <h1 className="font-bold text-center ">
            Engineering Impactful<br></br> Digital Solutions
        </h1>
       
        <div className="w-full max-w-full min-w-0 md:w-2/3 min-h-100 h-auto bg-green-300 p-2 hover:bg-red-200 rounded-lg transition duration-500 break-words [overflow-wrap:anywhere]">
            <h1 className="font-serif text-2xl font-bold underline p-2">
                 Professional Mission & Objective
                 </h1> 
            <div className="p-4 font-bold text-lg text-center">
            Motivated and detail-oriented Computer Science graduate seeking a Full Stack Developer, AI-Integrated Engineer, or Software Developer role. Hands-on experience building responsive web applications using the MERN Stack (MongoDB, Express.js, React.js, Node.js) and Python backend development with FastAPI. Skilled in RESTful API design, real-time applications, and scalable architectures. Strong foundation in Data Structures, problem-solving, and modern software development practices. Eager to contribute technical expertise, learn from industry professionals, and deliver impactful, user-focused solutions in a dynamic organization.
            </div>
        </div>

        </div>

  )
}

export default About