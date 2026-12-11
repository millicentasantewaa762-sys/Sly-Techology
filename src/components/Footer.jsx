import React from 'react'
import {
  FaTiktok,
  FaFacebookF,
  FaYoutube,
  FaXTwitter,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa6'

const Footer = () => {
  const socialLinks = [
    { icon: <FaTiktok />, href: '#', label: 'TikTok' },
    { icon: <FaFacebookF />, href: '#', label: 'Facebook' },
    { icon: <FaYoutube />, href: '#', label: 'YouTube' },
    { icon: <FaXTwitter />, href: '#', label: 'X' },
    { icon: <FaInstagram />, href: '#', label: 'Instagram' },
    { icon: <FaLinkedinIn />, href: '#', label: 'LinkedIn' },
  ]

  return (
    <footer className="bg-[#07111B] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 md:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h2 className="text-2xl font-extrabold tracking-[0.18em] text-white">
              SLY-TECHNOLOGY
            </h2>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-amber-400">
              Company
            </p>
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/70">
              Smart digital solutions for businesses, students, and growing
              brands. We build with clarity, confidence, and creativity.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">Quick Links</h3>
            <ul className="mt-5 space-y-3 text-sm text-white/70">
              <li>
                <a href="/" className="transition hover:text-sky-300">
                  Home
                </a>
              </li>
              <li>
                <a href="/about" className="transition hover:text-sky-300">
                  About
                </a>
              </li>
              <li>
                <a href="/services" className="transition hover:text-sky-300">
                  Services
                </a>
              </li>
              <li>
                <a href="/blogs" className="transition hover:text-sky-300">
                  Blogs
                </a>
              </li>
              <li>
                <a href="/contact" className="transition hover:text-sky-300">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">Contact</h3>
            <div className="mt-5 space-y-3 text-sm text-white/70">
              <p>Email: yourcompanyemail@gmail.com</p>
              <p>Phone: +233 XX XXX XXXX</p>
              <p>WhatsApp: +233 XX XXX XXXX</p>
              <p>Location: Ghana</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-white">Follow Us</h3>
            <p className="mt-5 text-sm leading-7 text-white/70">
              Stay connected with SLY-TECHNOLOGY on all our social platforms.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-white transition duration-300 hover:border-amber-400 hover:bg-amber-400 hover:text-[#07111B]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/55 md:flex-row md:items-center md:justify-between">
          <p>© 2026 SLY-TECHNOLOGY. All rights reserved.</p>
          <p>
            Built with <span className="text-amber-400">confidence</span> and{' '}
            <span className="text-sky-300">creativity</span>.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer