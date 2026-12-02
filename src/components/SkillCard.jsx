import React from 'react'

function SkillCard() {
  return (
    <div>
        <div className="flex h-full w-full min-w-0 min-h-0 flex-col break-words [overflow-wrap:anywhere]">
          <h1 className="text-3xl underline break-words [overflow-wrap:anywhere] p-2">
            Python developer
          </h1>
          <p className="text-lg font-mono break-words [overflow-wrap:anywhere] p-2">
            Experienced Python developer with a strong foundation in web development and data analysis.
          </p>
        </div>
    </div>
  )
}

export default SkillCard