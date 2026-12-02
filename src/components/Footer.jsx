import React from 'react'
import Addres from './Address'
import Footeraddres from './ContactForm'

function Footer() {
  return (
    <div className="flex min-h-screen w-full max-w-full min-w-0 flex-col items-center">
      <div className="w-full py-8 text-center text-2xl">
        <h1>Let's Work Together</h1>
      </div>
      <div className="mx-auto grid w-full max-w-6xl min-w-0 flex-1 grid-cols-1 items-center gap-8 px-4 py-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex w-full min-w-0 justify-center">
          <Addres />
        </div>
        <div className="flex w-full min-w-0 justify-center">
          <Footeraddres />
        </div>
      </div>
    </div>
  )
}

export default Footer