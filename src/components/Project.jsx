import React from 'react' 
import Projectcords from './ProjectCards'
import {props} from 'react'

function Project() {
  return (
    <div className="min-h-screen h-auto w-full max-w-full min-w-0 bg-gray-200">
      <div>
        <h1 className="text-3xl font-bold text-center py-8 hover:text-gray-500 transition duration-500 hover:scale-105">Projects</h1>

      </div>
      <div className="container mx-auto w-full max-w-full min-w-0 px-4 py-8">
         <Projectcords />
      </div>

    </div>
  )
}

export default Project