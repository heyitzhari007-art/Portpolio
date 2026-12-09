import SkillCard from './SkillCard'
import SkillCarrd2 from './SkillCarrd2'

function Skill() {
  return (
    
    <div className="h-screen bg-red-600 flex-col  w-full max-w-full min-w-0  flex  items-center   justify-center">
         <div className=" w-28  flex justify-center items-center text-center mb-10
         rounded-lg text-3xl font-bold hover:bg-gray-300 transition duration-500 hover:scale-105">
            skill
         </div>


        <div className="grid w-full max-w-full min-w-0 grid-cols-1 auto-rows-fr items-stretch gap-4 p-4 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex h-full w-full min-w-0 flex-col rounded-lg bg-red-300 p-2 break-words [overflow-wrap:anywhere]">
                <h1 className="underline text-2xl">Frontend</h1>
                <div>
                <ul className="min-w-0 font-mono break-words [overflow-wrap:anywhere]">
                            <li> React.js</li>
                            <li>Next.js</li>
                            <li> HTML5</li>
                            <li> CSS3</li>
                            <li> JavaScript</li>
                            <li>Tailwind CSS</li>
                            <li>shadcn/ui</li>
                            
                    </ul>
                    </div>    
                </div>


            <div className="flex  w-full min-w-0 flex-col rounded-lg  p-2 break-words [overflow-wrap:anywhere]">
                 <SkillCard/>
            </div>
            
            <div className="flex  w-full min-w-0 flex-col rounded-lg bg-red-400 p-2 break-words [overflow-wrap:anywhere]">
                     <SkillCarrd2/>
            </div>
        </div>
        



    </div>
  


  )
}

export default Skill