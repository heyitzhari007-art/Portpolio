import { Link, useLocation } from 'react-router-dom'

const linkClassName = `
  relative isolate overflow-hidden rounded-lg cursor-pointer
  transition-colors duration-300 hover:text-white
  after:content-[''] after:absolute after:inset-0 after:bg-[#00e5ff]
  after:[clip-path:polygon(0_0,0_0,0_100%,0_100%)]
  after:transition-all after:duration-500 after:ease-in-out after:z-[-1]
  hover:after:[clip-path:polygon(0_0,100%_0,100%_100%,0_100%)]
`

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/skills', label: 'Skill' },
  { to: '/projects', label: 'Project' },
  { to: '/contact', label: 'Contact' },
]

function Navbar() {
  const { pathname } = useLocation()

  return (
    <nav aria-label="Primary navigation" className="sticky top-2 z-50 mx-auto flex min-h-16 w-[calc(100%-2rem)] max-w-[500px] items-center justify-center rounded-full bg-gradient-to-r from-gray-300 to-neutral-600">
      <div className="flex w-full min-w-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-3 font-serif text-lg font-thin sm:gap-x-5 sm:text-xl">
        {links.map(({ to, label }) => (
          <Link
            key={to}
            to={to}
            className={linkClassName}
            onClick={() => {
              if (pathname === to) {
                const sectionId = to === '/' ? 'home' : to.slice(1)
                document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            }}
          >
            {label}
          </Link>
        ))}
      </div>

    </nav>
  )
}

export default Navbar