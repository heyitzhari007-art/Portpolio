function ProjectCards() {
    const project = [
        {
            title: 'Medi-map',
            description: 'Hospital indore Navigation system',
        },
        {
            title: 'Personal Portfolio',
            description: 'A personal portfolio website to showcase my work and skills.',
        },
        {
            title: "Coffee Shop Website",
            description: 'A modern coffee shop website with online ordering functionality.',
        },
    ];

  return (
    <div className="grid w-full max-w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2">
        {project.map((project,index) => (
            <div
                className="min-w-0 max-w-full"
                key={project.title}
            >
                <div className="w-full max-w-full min-w-0 border border-gray-300 p-4 bg-white rounded-lg shadow-md   transition-shadow hover:bg-red-200 hover:scale-105  hover:shadow-lg">
                    <h2 className="text-xl font-bold mb-2 hover:text-gray-500">{project.title}</h2>
                    <p>{project.description}</p>
                </div>
            </div>
        ))}
    </div>
  )
}

export default ProjectCards