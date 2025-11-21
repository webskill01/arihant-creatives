'use client'

import { useForm } from 'react-hook-form'
import { FaEnvelope, FaPhone, FaClock, FaCheckCircle, FaPalette, FaCrown, FaArrowRight, FaFacebook, FaLinkedin, FaInstagram, FaTimes, FaBars } from 'react-icons/fa'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'

export default function Home() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting },
    reset 
  } = useForm()

  const onSubmit = async (data) => {
    await new Promise(resolve => setTimeout(resolve, 1500))
    console.log('Form Data:', data)
    setIsSubmitted(true)
    reset()
    
    setTimeout(() => {
      setIsSubmitted(false)
    }, 5000)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed w-full text-white z-50 shadow-lg" style={{ backgroundColor: '#0F1A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-5">
          <div className="flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-xl sm:text-2xl font-poppins font-bold tracking-wide cursor-pointer z-50 relative"
            >
              ARIHANT <span style={{ color: '#FF7A21' }}>CREATIVES</span>
            </motion.div>
            
            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-6 lg:space-x-10 font-poppins font-semibold">
              <a href="#hero" className="transition-colors duration-300 cursor-pointer" style={{ color: 'white' }} onMouseEnter={(e) => e.target.style.color = '#2A6FF5'} onMouseLeave={(e) => e.target.style.color = 'white'}>Home</a>
              <a href="#about" className="transition-colors duration-300 cursor-pointer" style={{ color: 'white' }} onMouseEnter={(e) => e.target.style.color = '#2A6FF5'} onMouseLeave={(e) => e.target.style.color = 'white'}>About</a>
              <a 
                href="#contact" 
                className="px-6 py-2.5 rounded-lg transition-all duration-300 cursor-pointer"
                style={{ backgroundColor: '#FF7A21', color: 'white' }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = '#ff8a3d'
                  e.target.style.boxShadow = '0 4px 30px rgba(255, 122, 33, 0.3)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = '#FF7A21'
                  e.target.style.boxShadow = 'none'
                }}
              >
                Contact
              </a>
            </div>
            
            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMobileMenu}
              className="md:hidden text-white transition-colors cursor-pointer z-50 relative"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <FaTimes className="w-7 h-7" />
              ) : (
                <FaBars className="w-7 h-7" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeMobileMenu}
                className="fixed inset-0 z-30 md:hidden"
                style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}
              />
              
              {/* Mobile Menu */}
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'tween', duration: 0.3 }}
                className="fixed top-0 right-0 bottom-0 w-4/5 max-w-sm shadow-2xl md:hidden z-40"
                style={{ backgroundColor: '#0F1A2A' }}
              >
                <div className="flex flex-col h-full pt-24 px-8 space-y-4 font-poppins font-semibold text-lg">
                  <a 
                    href="#hero" 
                    onClick={closeMobileMenu}
                    className="text-white transition-colors duration-300 cursor-pointer py-3 border-b"
                    style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
                  >
                    Home
                  </a>
                  <a 
                    href="#about" 
                    onClick={closeMobileMenu}
                    className="text-white transition-colors duration-300 cursor-pointer py-3 border-b"
                    style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}
                  >
                    About
                  </a>
                  <a 
                    href="#contact" 
                    onClick={closeMobileMenu}
                    className="text-center px-6 py-4 rounded-xl transition-all duration-300 cursor-pointer text-white"
                    style={{ backgroundColor: '#FF7A21' }}
                  >
                    Contact Us
                  </a>

                  {/* Social Links in Mobile Menu */}
                  <div className="pt-8 mt-auto pb-8">
                    <p className="text-sm mb-4" style={{ color: '#9CA3AF' }}>Connect With Us</p>
                    <div className="flex gap-4">
                      <a href="#" className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer" style={{ backgroundColor: '#2A6FF5' }}>
                        <FaFacebook className="text-xl" />
                      </a>
                      <a href="#" className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer" style={{ backgroundColor: '#2A6FF5' }}>
                        <FaLinkedin className="text-xl" />
                      </a>
                      <a href="#" className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 cursor-pointer" style={{ backgroundColor: '#2A6FF5' }}>
                        <FaInstagram className="text-xl" />
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </nav>
      {/* Hero Section with Background Image */}
<section id="hero" className="relative flex items-center overflow-hidden" style={{ minHeight: '80vh' }}>
  {/* Background Image Layer */}
  <div className="absolute inset-0 z-0">
    <img 
      src="http://www.arihantcom.com/style/images/banner1.jpg" 
      alt="Background" 
      className="w-full h-full object-cover"
    />
    {/* Dark Overlay */}
    <div className="absolute inset-0" style={{ 
      background: 'linear-gradient(to right, rgba(15, 26, 42, 0.65), rgba(15, 26, 42, 0.50), rgba(26, 37, 55, 0.55))' 
    }}></div>
  </div>

  {/* Animated Background Elements */}
  <div className="absolute w-64 h-64 lg:w-80 lg:h-80 rounded-full blur-3xl animate-float z-0" 
    style={{ 
      top: '10%', 
      right: '8%', 
      backgroundColor: '#2A6FF5', 
      opacity: '0.08' 
    }}></div>
  <div className="absolute w-72 h-72 lg:w-96 lg:h-96 rounded-full blur-3xl animate-float z-0" 
    style={{ 
      bottom: '10%', 
      right: '15%', 
      backgroundColor: '#FF7A21', 
      opacity: '0.08',
      animationDelay: '1s' 
    }}></div>
  
  {/* Left-Aligned Content */}
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28 relative z-10 w-full">
    <div className="grid lg:grid-cols-12 gap-8 items-center">
      
      {/* Main Content - Left Side */}
      <motion.div 
        initial={{ opacity: 0, x: -30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
        className="lg:col-span-7 text-white space-y-5 lg:space-y-6"
      >
        {/* Badge */}
        <div className="inline-block px-4 py-2 rounded-full text-xs sm:text-sm font-inter font-medium border" 
          style={{ 
            backgroundColor: 'rgba(42, 111, 245, 0.2)', 
            borderColor: '#2A6FF5' 
          }}>
          ✨ Trusted Since 1987
        </div>
        
        {/* Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-poppins font-bold leading-tight uppercase tracking-wide">
          GRAPHIC<br />
          <span style={{ color: '#FF7A21' }}>DESIGNING</span><br />
          EXCELLENCE
        </h1>
        
        {/* Description */}
        <p className="text-base sm:text-lg lg:text-xl font-inter leading-relaxed max-w-2xl" style={{ color: '#E5E7EB' }}>
          We transform your ideas into <span className="font-semibold" style={{ color: '#FF7A21' }}>stunning visual designs</span> that elevate your brand and captivate your audience.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 pt-4">
          <a 
            href="#contact" 
            className="group text-white px-7 py-3.5 rounded-xl font-poppins font-semibold text-base transition-all duration-300 text-center cursor-pointer flex items-center justify-center gap-2 shadow-lg"
            style={{ backgroundColor: '#FF7A21' }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#ff8a3d'
              e.target.style.transform = 'translateY(-2px)'
              e.target.style.boxShadow = '0 10px 30px rgba(255, 122, 33, 0.4)'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = '#FF7A21'
              e.target.style.transform = 'translateY(0)'
              e.target.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.2)'
            }}
          >
            Get Started
            <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a 
            href="#about" 
            className="bg-transparent border-2 px-7 py-3.5 rounded-xl font-poppins font-semibold text-base transition-all duration-300 text-center cursor-pointer backdrop-blur-sm"
            style={{ borderColor: '#2A6FF5', color: 'white', backgroundColor: 'rgba(42, 111, 245, 0.1)' }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#2A6FF5'
              e.target.style.borderColor = '#2A6FF5'
              e.target.style.transform = 'translateY(-2px)'
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'rgba(42, 111, 245, 0.1)'
              e.target.style.borderColor = '#2A6FF5'
              e.target.style.transform = 'translateY(0)'
            }}
          >
            Learn More
          </a>
        </div>

        {/* Trust Badges - Compact */}
        <div className="flex flex-wrap gap-6 lg:gap-8 pt-6 border-t" style={{ borderColor: 'rgba(255, 255, 255, 0.15)' }}>
          <div>
            <p className="text-3xl lg:text-4xl font-poppins font-bold" style={{ color: '#FF7A21' }}>38+</p>
            <p className="font-inter text-xs lg:text-sm mt-1" style={{ color: '#D1D5DB' }}>Years Experience</p>
          </div>
          <div>
            <p className="text-3xl lg:text-4xl font-poppins font-bold" style={{ color: '#FF7A21' }}>500+</p>
            <p className="font-inter text-xs lg:text-sm mt-1" style={{ color: '#D1D5DB' }}>Happy Clients</p>
          </div>
          <div>
            <p className="text-3xl lg:text-4xl font-poppins font-bold" style={{ color: '#FF7A21' }}>1000+</p>
            <p className="font-inter text-xs lg:text-sm mt-1" style={{ color: '#D1D5DB' }}>Projects Done</p>
          </div>
        </div>
      </motion.div>

      {/* Right Side - Floating Service Cards (Desktop Only) */}
      <motion.div 
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="lg:col-span-5 hidden lg:flex flex-col gap-4 justify-center"
      >
        {/* Logo Design Card */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="bg-white/10 backdrop-blur-md p-5 rounded-2xl shadow-lg border cursor-default hover:bg-white/20 transition-all duration-300"
          style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl" style={{ backgroundColor: 'rgba(255, 122, 33, 0.2)' }}>
              <FaPalette className="text-3xl" style={{ color: '#FF7A21' }} />
            </div>
            <div className="text-left">
              <p className="font-poppins font-bold text-lg text-white">Logo Design</p>
              <p className="font-inter text-sm" style={{ color: '#D1D5DB' }}>Premium Quality Solutions</p>
            </div>
          </div>
        </motion.div>
        
        {/* Branding Card */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
          className="backdrop-blur-md p-5 rounded-2xl shadow-lg border cursor-default hover:brightness-110 transition-all duration-300 ml-8"
          style={{ backgroundColor: 'rgba(255, 122, 33, 0.85)', borderColor: 'rgba(255, 255, 255, 0.3)' }}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl" style={{ backgroundColor: 'rgba(255, 255, 255, 0.2)' }}>
              <FaCrown className="text-white text-3xl" />
            </div>
            <div className="text-left">
              <p className="text-white font-poppins font-bold text-lg">Branding</p>
              <p className="text-white/90 font-inter text-sm">Complete Identity Solutions</p>
            </div>
          </div>
        </motion.div>

        {/* Graphic Design Card */}
        <motion.div 
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 1 }}
          className="bg-white/10 backdrop-blur-md p-5 rounded-2xl shadow-lg border cursor-default hover:bg-white/20 transition-all duration-300"
          style={{ borderColor: 'rgba(42, 111, 245, 0.3)' }}
        >
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl" style={{ backgroundColor: 'rgba(42, 111, 245, 0.2)' }}>
              <svg className="w-8 h-8" style={{ color: '#2A6FF5' }} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="text-left">
              <p className="font-poppins font-bold text-lg text-white">Graphic Design</p>
              <p className="font-inter text-sm" style={{ color: '#D1D5DB' }}>Creative Excellence</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>

    {/* Mobile Service Cards - Below Content */}
    <div className="lg:hidden flex flex-col gap-3 mt-8">
      <div className="bg-white/10 backdrop-blur-md p-4 rounded-xl shadow-lg border flex items-center gap-3"
        style={{ borderColor: 'rgba(255, 255, 255, 0.2)' }}>
        <FaPalette className="text-2xl" style={{ color: '#FF7A21' }} />
        <div>
          <p className="font-poppins font-bold text-sm text-white">Logo Design</p>
          <p className="font-inter text-xs" style={{ color: '#D1D5DB' }}>Premium Quality</p>
        </div>
      </div>
      
      <div className="backdrop-blur-md p-4 rounded-xl shadow-lg border flex items-center gap-3"
        style={{ backgroundColor: 'rgba(255, 122, 33, 0.85)', borderColor: 'rgba(255, 255, 255, 0.3)' }}>
        <FaCrown className="text-white text-2xl" />
        <div>
          <p className="text-white font-poppins font-bold text-sm">Branding</p>
          <p className="text-white/90 font-inter text-xs">Complete Solutions</p>
        </div>
      </div>
    </div>
  </div>
</section>



      {/* About Section */}
      <section id="about" className="py-10" style={{ backgroundColor: '#F4E9D8' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Image */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative order-2 lg:order-1"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-soft hover:shadow-glow transition-shadow duration-500 h-[400px] lg:h-[550px]">
                <img 
                  src="http://www.arihantcom.com/style/images/art/about.jpg" 
                  alt="About Arihant Creatives" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0" style={{
                  background: 'linear-gradient(to top, rgba(15, 26, 42, 0.5), transparent)'
                }}></div>
                
                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 p-4 lg:p-6 rounded-2xl" style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.95)',
                  backdropFilter: 'blur(8px)'
                }}>
                  <p className="font-poppins font-bold text-2xl lg:text-3xl" style={{ color: '#FF7A21' }}>Since 1987</p>
                  <p className="font-inter text-sm" style={{ color: '#0F1A2A' }}>38+ Years of Excellence</p>
                </div>
              </div>
            </motion.div>
            
            {/* Content */}
            <motion.div 
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6 lg:space-y-8 order-1 lg:order-2"
            >
              <div className="inline-block px-4 py-2 rounded-full text-xs sm:text-sm font-inter font-medium" style={{
                backgroundColor: 'rgba(42, 111, 245, 0.1)',
                color: '#2A6FF5'
              }}>
                About Arihant Creatives
              </div>
              
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold leading-tight" style={{ color: '#0F1A2A' }}>
                Established Since <span style={{ color: '#FF7A21' }}>1987</span>
              </h2>
              
              <p className="text-base lg:text-lg font-inter leading-relaxed" style={{ color: '#374151' }}>
                Arihant Computer Centre has set a benchmark in delivering services with excellence and dedication. We are a trusted name in the region for providing multitude of services in graphic design and computer solutions.
              </p>
              
              <p className="text-base lg:text-lg font-inter leading-relaxed" style={{ color: '#374151' }}>
                We believe in strengthening your business into well-acknowledged brands with our zealous services in the competitive sphere of Graphic Design and Branding by creating a visual identity in the digital world.
              </p>

              {/* Service Cards */}
              <div className="grid sm:grid-cols-2 gap-5 lg:gap-6 pt-4">
                <div className="group bg-white p-5 lg:p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-300 cursor-pointer hover:-translate-y-1">
                  <FaPalette className="text-4xl mb-3" style={{ color: '#2A6FF5' }} />
                  <h3 className="font-poppins font-semibold text-lg mb-2" style={{ color: '#0F1A2A' }}>Graphic Design</h3>
                  <p className="text-sm font-inter leading-relaxed" style={{ color: '#6B7280' }}>Professional designs for all your branding needs</p>
                </div>
                
                <div className="group bg-white p-5 lg:p-6 rounded-2xl shadow-soft hover:shadow-glow transition-all duration-300 cursor-pointer hover:-translate-y-1">
                  <FaCrown className="text-4xl mb-3" style={{ color: '#FF7A21' }} />
                  <h3 className="font-poppins font-semibold text-lg mb-2" style={{ color: '#0F1A2A' }}>Branding</h3>
                  <p className="text-sm font-inter leading-relaxed" style={{ color: '#6B7280' }}>Complete brand identity solutions</p>
                </div>
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 lg:gap-6 pt-6 border-t" style={{ borderColor: '#D1D5DB' }}>
                <div className="flex items-center gap-3">
                  <FaCheckCircle className="text-2xl" style={{ color: '#10B981' }} />
                  <span className="font-inter font-medium text-sm lg:text-base" style={{ color: '#0F1A2A' }}>Registered Micro Enterprise</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12 lg:mb-16"
          >
            <div className="inline-block px-4 py-2 rounded-full text-xs sm:text-sm font-inter font-medium mb-4 lg:mb-6" style={{
              backgroundColor: 'rgba(255, 122, 33, 0.1)',
              color: '#FF7A21'
            }}>
              Get In Touch
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-poppins font-bold mb-4 lg:mb-6 leading-tight" style={{ color: '#0F1A2A' }}>
              Let's Start Your <span style={{ color: '#FF7A21' }}>Creative Journey</span>
            </h2>
            <p className="text-base lg:text-lg font-inter max-w-2xl mx-auto leading-relaxed" style={{ color: '#6B7280' }}>
              Ready to transform your brand? Fill out the form below and our team will get back to you within 24 hours.
            </p>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="rounded-3xl p-6 sm:p-8 lg:p-12 shadow-soft"
            style={{ backgroundColor: '#F4E9D8' }}
          >
            {isSubmitted && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="mb-6 lg:mb-8 p-4 lg:p-5 rounded-2xl flex items-center gap-3" style={{
                  backgroundColor: '#F0FDF4',
                  border: '2px solid #10B981'
                }}
              >
                <FaCheckCircle className="text-2xl flex-shrink-0" style={{ color: '#10B981' }} />
                <p className="font-inter font-medium text-sm lg:text-base" style={{ color: '#047857' }}>Thank you! We'll contact you within 24 hours.</p>
              </motion.div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 lg:space-y-8">
              
              {/* Name & Email */}
              <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
                <div>
                  <label htmlFor="name" className="block font-poppins font-semibold mb-2 lg:mb-3 text-sm lg:text-base" style={{ color: '#0F1A2A' }}>
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    {...register('name', { 
                      required: 'Name is required',
                      minLength: { value: 2, message: 'Name must be at least 2 characters' }
                    })}
                    className="w-full px-4 lg:px-5 py-3 lg:py-4 rounded-xl border-2 focus:outline-none transition-colors duration-300 font-inter text-sm lg:text-base"
                    style={{ 
                      borderColor: errors.name ? '#EF4444' : '#D1D5DB',
                      focusBorderColor: '#2A6FF5'
                    }}
                    placeholder="John Doe"
                  />
                  {errors.name && (
                    <p className="mt-2 text-xs lg:text-sm font-inter" style={{ color: '#EF4444' }}>{errors.name.message}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="email" className="block font-poppins font-semibold mb-2 lg:mb-3 text-sm lg:text-base" style={{ color: '#0F1A2A' }}>
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    {...register('email', { 
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address'
                      }
                    })}
                    className="w-full px-4 lg:px-5 py-3 lg:py-4 rounded-xl border-2 focus:outline-none transition-colors duration-300 font-inter text-sm lg:text-base"
                    style={{ 
                      borderColor: errors.email ? '#EF4444' : '#D1D5DB'
                    }}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p className="mt-2 text-xs lg:text-sm font-inter" style={{ color: '#EF4444' }}>{errors.email.message}</p>
                  )}
                </div>
              </div>

              {/* Phone */}
              <div>
                <label htmlFor="phone" className="block font-poppins font-semibold mb-2 lg:mb-3 text-sm lg:text-base" style={{ color: '#0F1A2A' }}>
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  {...register('phone', {
                    pattern: {
                      value: /^[0-9+\s-()]*$/,
                      message: 'Invalid phone number'
                    }
                  })}
                  className="w-full px-4 lg:px-5 py-3 lg:py-4 rounded-xl border-2 focus:outline-none transition-colors duration-300 font-inter text-sm lg:text-base"
                  style={{ 
                    borderColor: errors.phone ? '#EF4444' : '#D1D5DB'
                  }}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && (
                  <p className="mt-2 text-xs lg:text-sm font-inter" style={{ color: '#EF4444' }}>{errors.phone.message}</p>
                )}
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className="block font-poppins font-semibold mb-2 lg:mb-3 text-sm lg:text-base" style={{ color: '#0F1A2A' }}>
                  Project Details *
                </label>
                <textarea
                  id="message"
                  {...register('message', { 
                    required: 'Message is required',
                    minLength: { value: 10, message: 'Message must be at least 10 characters' }
                  })}
                  rows="5"
                  className="w-full px-4 lg:px-5 py-3 lg:py-4 rounded-xl border-2 focus:outline-none transition-colors duration-300 font-inter resize-none text-sm lg:text-base"
                  style={{ 
                    borderColor: errors.message ? '#EF4444' : '#D1D5DB'
                  }}
                  placeholder="Tell us about your project requirements..."
                ></textarea>
                {errors.message && (
                  <p className="mt-2 text-xs lg:text-sm font-inter" style={{ color: '#EF4444' }}>{errors.message.message}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="group w-full text-white px-8 py-4 lg:py-5 rounded-xl font-poppins font-semibold text-base lg:text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                style={{ backgroundColor: '#FF7A21' }}
                onMouseEnter={(e) => {
                  if (!isSubmitting) {
                    e.target.style.backgroundColor = '#ff8a3d'
                    e.target.style.transform = 'scale(1.02)'
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSubmitting) {
                    e.target.style.backgroundColor = '#FF7A21'
                    e.target.style.transform = 'scale(1)'
                  }
                }}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  <>
                    Send Message
                    <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Contact Info Cards */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="grid sm:grid-cols-3 gap-5 lg:gap-6 mt-10 lg:mt-16"
          >
            <div className="group text-center p-6 lg:p-8 rounded-2xl hover:shadow-glow transition-all duration-300 cursor-pointer hover:-translate-y-1" style={{ backgroundColor: '#F2F2F2' }}>
              <FaEnvelope className="text-4xl lg:text-5xl mb-3 lg:mb-4 mx-auto group-hover:scale-110 transition-transform" style={{ color: '#2A6FF5' }} />
              <h3 className="font-poppins font-semibold mb-2 text-base lg:text-lg" style={{ color: '#0F1A2A' }}>Email Us</h3>
              <p className="font-inter text-sm lg:text-base break-words" style={{ color: '#6B7280' }}>info@arihantcreatives.com</p>
            </div>
            
            <div className="group text-center p-6 lg:p-8 rounded-2xl hover:shadow-glow transition-all duration-300 cursor-pointer hover:-translate-y-1" style={{ backgroundColor: '#F2F2F2' }}>
              <FaPhone className="text-4xl lg:text-5xl mb-3 lg:mb-4 mx-auto group-hover:scale-110 transition-transform" style={{ color: '#FF7A21' }} />
              <h3 className="font-poppins font-semibold mb-2 text-base lg:text-lg" style={{ color: '#0F1A2A' }}>Call Us</h3>
              <p className="font-inter text-sm lg:text-base" style={{ color: '#6B7280' }}>+91 98765 43210</p>
            </div>
            
            <div className="group text-center p-6 lg:p-8 rounded-2xl hover:shadow-glow transition-all duration-300 cursor-pointer hover:-translate-y-1" style={{ backgroundColor: '#F2F2F2' }}>
              <FaClock className="text-4xl lg:text-5xl mb-3 lg:mb-4 mx-auto group-hover:scale-110 transition-transform" style={{ color: '#2A6FF5' }} />
              <h3 className="font-poppins font-semibold mb-2 text-base lg:text-lg" style={{ color: '#0F1A2A' }}>Working Hours</h3>
              <p className="font-inter text-sm lg:text-base" style={{ color: '#6B7280' }}>Mon - Sat: 9AM - 6PM</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-white py-10" style={{ backgroundColor: '#0F1A2A' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 mb-10 lg:mb-12">
            
            {/* Brand */}
            <div className="space-y-4">
              <h3 className="text-xl lg:text-2xl font-poppins font-bold">
                ARIHANT <span style={{ color: '#FF7A21' }}>CREATIVES</span>
              </h3>
              <p className="font-inter text-sm lg:text-base leading-relaxed" style={{ color: '#9CA3AF' }}>
                A venture of Arihant Computer Centre. Established 1987. Delivering excellence in graphic design and branding for 38+ years.
              </p>
            </div>
            
            {/* Quick Links */}
            <div className="space-y-4">
              <h4 className="font-poppins font-semibold text-lg mb-4 lg:mb-5">Quick Links</h4>
              <ul className="space-y-3 font-inter text-sm lg:text-base pt-2">
                <li>
                  <a href="#hero" className="transition-colors cursor-pointer flex items-center gap-2" style={{ color: '#9CA3AF' }}>
                    <FaArrowRight className="text-xs" /> Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors cursor-pointer flex items-center gap-2" style={{ color: '#9CA3AF' }}>
                    <FaArrowRight className="text-xs" /> About
                  </a>
                </li>
                <li>
                  <a href="#contact" className="transition-colors cursor-pointer flex items-center gap-2" style={{ color: '#9CA3AF' }}>
                    <FaArrowRight className="text-xs" /> Contact
                  </a>
                </li>
              </ul>
            </div>
            
            {/* Social */}
            <div className="space-y-4">
              <h4 className="font-poppins font-semibold text-lg ">Connect With Us</h4>
              <div className="flex gap-4 pt-2">
                <a href="#" className="w-8 h-8 rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 cursor-pointer" style={{ backgroundColor: '#2A6FF5' }}>
                  <FaFacebook className="text-xl" />
                </a>
                <a href="#" className="w-8 h-8  rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 cursor-pointer" style={{ backgroundColor: '#2A6FF5' }}>
                  <FaLinkedin className="text-xl" />
                </a>
                <a href="#" className="w-8 h-8  rounded-xl flex items-center justify-center hover:scale-110 transition-all duration-300 cursor-pointer" style={{ backgroundColor: '#2A6FF5' }}>
                  <FaInstagram className="text-xl" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Copyright */}
          <div className="border-t text-center space-y-2" style={{ borderColor: 'rgba(255, 255, 255, 0.1)' }}>
            <p className="font-inter text-sm lg:text-base" style={{ color: '#9CA3AF' }}>
              © 2025 Arihant Creatives. All rights reserved. | Founded by Late Sardar Gurdial Singh Ji
            </p>
            <p className="font-inter text-xs lg:text-sm" style={{ color: '#6B7280' }}>
              Demo website created by <span className="font-semibold cursor-pointer hover:underline" style={{ color: '#FF7A21' }}>EaseBuilds</span>
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
