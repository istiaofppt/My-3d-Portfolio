import { NavLink, useLocation } from 'react-router-dom'

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <header className='header'>

      <NavLink to="/" className='w-10 h-10 rounded-lg bg-white items-center justify-center flex font-bold shadow-md'>
        <p className='blue-gradient_text'>AH</p>
      </NavLink>

      <nav className='flex text-lg gap-7 font-medium'>

        {pathname !== '/about' && (
          <NavLink to="/about" className={({ isActive }) => isActive ? 'text-blue-500' : 'text-black'}>
            About
          </NavLink>
        )}

        {pathname !== '/projects' && (
          <NavLink to="/projects" className={({ isActive }) => isActive ? 'text-blue-500' : 'text-black'}>
            Projects
          </NavLink>
        )}

        {pathname !== '/contact' && (
          <NavLink to="/contact" className={({ isActive }) => isActive ? 'text-blue-500' : 'text-black'}>
            Contact
          </NavLink>
        )}
      </nav>
    </header>
  )
}

export default Navbar