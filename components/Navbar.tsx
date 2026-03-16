'use client'

import { useState, useEffect } from 'react'
import { m, useScroll } from 'framer-motion'
import Image from 'next/image'

const navItems = [
  { name: 'About', href: '#about' },
  { name: 'Features', href: '#features' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Recordings', href: '#call-recordings' },
  { name: 'Packages', href: '#packages' },
  { name: 'Tools', href: '#tools' },
  { name: 'Founders', href: '#founders' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('hero')
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Active section tracking with IntersectionObserver
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]')
    
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px', // Trigger when section is in the middle of viewport
      threshold: 0
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(`#${entry.target.id}`)
        }
      })
    }, observerOptions)

    sections.forEach((section) => {
      observer.observe(section)
    })

    return () => {
      sections.forEach((section) => {
        observer.unobserve(section)
      })
    }
  }, [])

  const scrollToSection = (href: string) => {
    setActiveSection(href)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      {/* Progress Bar */}
      <m.div
        className="fixed top-0 left-0 right-0 h-1 bg-primary-500 origin-left z-[500]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* Main Navbar */}
      <m.nav
        className={`fixed top-0 left-0 right-0 z-[500] transition-all duration-500 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-primary-100' 
            : 'bg-transparent'
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.3, ease: [0.43, 0.13, 0.23, 0.96] }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <m.button
              onClick={scrollToTop}
              className="flex items-center space-x-3 cursor-pointer"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center shadow-md p-1">
                <Image
                  src="/logo.png"
                  alt="One Call Away Logo"
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>
              <span className={`text-xl font-bold transition-colors duration-500 ${
                isScrolled ? 'text-secondary-900' : 'text-white'
              }`}              >
                One Call Away
              </span>
            </m.button>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-8">
              {navItems.map((item, index) => (
                <m.button
                  key={item.name}
                  onClick={() => scrollToSection(item.href)}
                  className={`relative text-sm font-medium transition-all duration-300 ${
                    activeSection === item.href 
                      ? 'text-primary-600 font-semibold' 
                      : isScrolled 
                        ? 'text-secondary-700 hover:text-primary-600' 
                        : 'text-white hover:text-white/80'
                  }`}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.05 }}
                  whileHover={{ y: -2 }}
                >
                  {item.name}
                  {activeSection === item.href && (
                    <m.div
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-600 rounded-full shadow-lg"
                      layoutId="navbar-indicator"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                    />
                  )}
                </m.button>
              ))}
            </div>

            {/* CTA Button */}
            <m.button
              onClick={() => scrollToSection('#contact')}
              className={`px-6 py-2 rounded-lg font-semibold text-sm transition-all duration-500 shadow-md hover:shadow-lg ${
                isScrolled 
                  ? 'bg-primary-600 text-white hover:bg-primary-700' 
                  : 'bg-white text-primary-600 hover:bg-white/90'
              }`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              Book a Call
            </m.button>
          </div>
        </div>
      </m.nav>
    </>
  )
}