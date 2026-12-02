import React from 'react'

function Addres() {
    const address=[{
        name:"My address",
        place:"Madurai,kudalpudur"
    },
    {
        number:"NUMBER",
        Number:"1234567890"
    },
    {
       email:"EMAIL",
       Email:"heyitzhari007@gmail.com"
    }
      ]
  return (
    <div className='flex h-auto min-h-96 w-full max-w-96 min-w-0 flex-col gap-6 rounded-lg border border-gray-300 p-6
    hover:bg-green-300 transition duration-500 hover:scale-105'>
        <div className="border-red-500  rounded-lg hover:bg-blue-500 p-2 " >
            <h2 className="text-2xl font-bold underline ">{address[0].name}</h2>
            <p>{address[0].place}</p>
        </div>
        <div className="border-red-500  rounded-lg hover:bg-blue-500 p-2">
            <p className="font-bold text-2xl font-serif underline">{address[1].number}</p> 
            <p>{address[1].Number}</p>
        </div>
        <div className="border-red-500  rounded-lg hover:bg-blue-500 p-2">
            <p className="font-bold text-2xl font-serif underline">{address[2].email}</p>
             <p>{address[2].Email}</p>
        </div>
      
      
      
    </div>
  )
}

export default Addres