import React from 'react'


function Navbar({ navigate }) {
  return (
    <nav className="sticky top-0 z-50 min-h-16 h-auto w-full max-w-full bg-red-300 ">
      <div className="flex min-w-0 w-full max-w-full flex-wrap fond-thin font-serif justify-center items-center text-lg sm:text-2xl gap-3 p-4">
        <button type="button" onClick={() => navigate('/')} className="hover:text-blue-300">Home</button>
        <button type="button" onClick={() => navigate('/about')} className="hover:text-blue-300">About</button>
        <button type="button" onClick={() => navigate('/skills')} className="hover:text-blue-300">Skill</button>
        <button type="button" onClick={() => navigate('/projects')} className="hover:text-blue-300">Project</button>
        <button type="button" onClick={() => navigate('/contact')} className="hover:text-blue-300">Contect</button>
      </div>
      
    </nav>
  )
}

export default Navbar