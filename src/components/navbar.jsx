import React from 'react'
import { Link, NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div>
      <header className="bg-[#0230a4] relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 md:py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="font-semibold text-white text-xl sm:text-2xl md:text-3xl">
                MCD HRMS Portal
              </h1>
              <p className="font-light text-white text-sm sm:text-base md:text-lg">
                Municipal Corporation of Delhi
              </p>
            </div>

            <nav className="flex flex-wrap items-center gap-4 md:gap-6">
              <Link to='/' className='font-medium text-white text-base md:text-xl hover:underline'>
              Home
              </Link>
              <NavLink to='/aboutus' className={"font-medium text-white text-base md:text-xl hover:underline"}>
              About us
              </NavLink>
              <Link to='/login'>
              <button
                // onClick={onNavigateLogin}
                className="font-medium text-white cursor-pointer text-base md:text-xl hover:underline"
              >
                Login/SignUp
              </button>
              </Link>
            </nav>
          </div>
        </div>
      </header>
    </div>
  )
}

export default Navbar
