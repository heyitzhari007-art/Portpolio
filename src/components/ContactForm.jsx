function Footeraddres() {
  return (
    <div className='mx-auto flex w-full max-w-2xl min-w-0 flex-col gap-4'>
        <div className='flex w-full max-w-full min-w-0 flex-col gap-2 sm:flex-row'>
            <input type="text" placeholder="Enter your name" className='w-full max-w-full min-w-0 border border-gray-300 p-2 rounded-lg'/>
             <input type="text" placeholder='Enter your email' className='w-full max-w-full min-w-0 border border-gray-300 p-2 rounded-lg'/>
        </div>
        <div className='w-full min-w-0'>
            <input type="text" placeholder='subject' className='w-full max-w-full min-w-0 border border-gray-300 p-2 rounded-lg'/>
        </div>
        <div className='w-full min-w-0'>
            <input type="text" placeholder='Enter your message' className='w-full max-w-full min-w-0 border border-gray-300 p-2 rounded-lg'/>
        </div >
        
        <button type="button" className='flex w-full max-w-96 self-center items-center justify-center rounded-lg bg-blue-500 p-2 text-center text-white cursor-pointer'>Submit</button>


    </div>
  )
}

export default Footeraddres