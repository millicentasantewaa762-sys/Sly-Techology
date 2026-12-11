import React, { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const mobileMenuRef = useRef(null)
  const menuButtonRef = useRef(null)
  const location = useLocation()

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Blogs', path: '/blogs' },
    { name: 'Contact', path: '/contact' },
  ]

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        mobileMenuOpen &&
        mobileMenuRef.current &&
        !mobileMenuRef.current.contains(event.target) &&
        menuButtonRef.current &&
        !menuButtonRef.current.contains(event.target)
      ) {
        setMobileMenuOpen(false)
      }
    }

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleEscape)
    }
  }, [mobileMenuOpen])

  const getNavLinkClass = ({ isActive }) =>
    `relative transition duration-300 ${
      isActive ? 'text-amber-400' : 'text-white hover:text-sky-300'
    }`

  const getMobileNavLinkClass = ({ isActive }) =>
    `block rounded-xl px-4 py-3 text-sm font-semibold transition ${
      isActive
        ? 'bg-amber-400 text-[#07111B]'
        : 'text-white hover:bg-white/5 hover:text-sky-300'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111B]/95 text-white backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-6 lg:px-8">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3">
          <img
            src="/logo.svg"
            alt="SLY-TECHNOLOGY logo"
            className="h-9 w-9 rounded-full object-cover sm:h-10 sm:w-10"
          />
          <div className="min-w-0">
            <h1 className="truncate text-base font-extrabold tracking-[0.14em] text-white sm:text-lg md:text-2xl md:tracking-[0.18em]">
              SLY-TECHNOLOGY
            </h1>
            <p className="text-[9px] uppercase tracking-[0.28em] text-amber-400 sm:text-[10px] sm:tracking-[0.35em]">
              Company
            </p>
          </div>
        </Link>

        <nav className="hidden md:block">
          <ul className="flex items-center space-x-6 text-sm font-medium">
            {navLinks.map((link) => (
              <li key={link.path}>
                <NavLink
                  to={link.path}
                  end={link.path === '/'}
                  className={getNavLinkClass}
                >
                  {({ isActive }) => (
                    <span className="relative inline-block">
                      {link.name}
                      <span
                        className={`absolute -bottom-2 left-0 h-[2px] rounded-full bg-amber-400 transition-all duration-300 ${
                          isActive ? 'w-full' : 'w-0'
                        }`}
                      />
                    </span>
                  )}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Link
            to="/contact"
            className="rounded-full bg-amber-400 px-3 py-2 text-xs font-semibold text-[#07111B] transition duration-300 hover:scale-105 hover:bg-sky-400 hover:text-white sm:px-5 sm:py-2.5 sm:text-sm"
          >
            Get Started
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-sky-400 hover:text-sky-300 md:hidden"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden">
          <div className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[1px]" />
          <div
            ref={mobileMenuRef}
            className="absolute left-4 right-4 top-full z-50 mt-3 rounded-[1.5rem] border border-white/10 bg-[#0b1622] p-4 shadow-2xl"
          >
            <nav>
              <ul className="flex flex-col gap-2">
                {navLinks.map((link) => (
                  <li key={link.path}>
                    <NavLink
                      to={link.path}
                      end={link.path === '/'}
                      className={getMobileNavLinkClass}
                    >
                      {link.name}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-4 border-t border-white/10 pt-4">
              <Link
                to="/contact"
                className="block rounded-full bg-amber-400 px-4 py-3 text-center text-sm font-semibold text-[#07111B] transition hover:bg-sky-400 hover:text-white"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header