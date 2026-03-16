'use client'

import { m, AnimatePresence } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'

// Testimonial images
const testimonialImages = [
  { id: 1, src: '/Testimonials/t1.png', alt: 'Client Testimonial 1' },
  { id: 2, src: '/Testimonials/t2.png', alt: 'Client Testimonial 2' },
  { id: 3, src: '/Testimonials/t3.png', alt: 'Client Testimonial 3' },
  { id: 4, src: '/Testimonials/t4.png', alt: 'Client Testimonial 4' },
  { id: 5, src: '/Testimonials/t5.png', alt: 'Client Testimonial 5' },
]

function TestimonialCarousel() {
  const [isPaused, setIsPaused] = useState(false)
  const [selectedImage, setSelectedImage] = useState<typeof testimonialImages[0] | null>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)
  
  // Duplicate images for infinite scroll effect
  const allImages = [...testimonialImages, ...testimonialImages, ...testimonialImages]

  // Auto-scroll effect
  useEffect(() => {
    if (isPaused || !scrollRef.current || isDragging) return

    const scrollContainer = scrollRef.current
    const scrollSpeed = 0.8 // pixels per frame

    let animationId: number

    const animate = () => {
      if (!isPaused && !isDragging && scrollContainer) {
        scrollContainer.scrollLeft += scrollSpeed

        // Reset scroll when we've scrolled through one set
        const maxScroll = scrollContainer.scrollWidth / 3
        if (scrollContainer.scrollLeft >= maxScroll) {
          scrollContainer.scrollLeft = 0
        }
      }
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(animationId)
    }
  }, [isPaused, isDragging])

  // Mouse drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 2
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  const handleMouseUp = () => {
    setIsDragging(false)
  }

  const handleMouseLeave = () => {
    setIsDragging(false)
    setIsPaused(false)
  }

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.touches[0].pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !scrollRef.current) return
    const x = e.touches[0].pageX - scrollRef.current.offsetLeft
    const walk = (x - startX) * 2
    scrollRef.current.scrollLeft = scrollLeft - walk
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  const handleImageClick = (testimonial: typeof testimonialImages[0]) => {
    setSelectedImage(testimonial)
  }

  return (
    <>
      <m.div
        className="relative w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.2 }}
      >
        {/* Main Carousel Container */}
        <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border-4 border-white/20 p-8">
          {/* Scrolling Track */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-scroll scrollbar-hide cursor-grab active:cursor-grabbing"
            style={{ scrollBehavior: isDragging ? 'auto' : 'smooth', scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={handleMouseLeave}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {allImages.map((testimonial, index) => (
              <m.div
                key={`${testimonial.id}-${index}`}
                className="flex-shrink-0 relative cursor-pointer"
                style={{
                  width: '350px',
                  height: '500px',
                }}
                onClick={() => handleImageClick(testimonial)}
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.2 }}
              >
                <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-lg bg-gray-100">
                  <Image
                    src={testimonial.src}
                    alt={testimonial.alt}
                    fill
                    className="object-contain"
                    sizes="350px"
                  />
                </div>
              </m.div>
            ))}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={() => {
              if (scrollRef.current) {
                scrollRef.current.scrollBy({ left: -366, behavior: 'smooth' })
              }
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 z-10"
            aria-label="Scroll left"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={() => {
              if (scrollRef.current) {
                scrollRef.current.scrollBy({ left: 366, behavior: 'smooth' })
              }
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all duration-200 hover:scale-110 z-10"
            aria-label="Scroll right"
          >
            <svg className="w-6 h-6 text-gray-800" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </m.div>

      {/* Image Popup Modal */}
      <AnimatePresence>
        {selectedImage && (
          <>
            {/* Backdrop */}
            <m.div
              className="fixed inset-0 bg-black/90 backdrop-blur-sm z-[9998]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedImage(null)}
            />
            
            {/* Modal Container */}
            <m.div
              className="fixed inset-0 z-[9999] flex items-center justify-center p-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              onClick={() => setSelectedImage(null)}
            >
              <div className="relative flex items-center justify-center w-full h-full">
                {/* Close Button */}
                <button
                  onClick={() => setSelectedImage(null)}
                  className="absolute top-0 right-0 text-white hover:text-gray-300 transition-colors z-10 bg-black/50 rounded-full p-2"
                  aria-label="Close image"
                >
                  <svg
                    className="w-8 h-8"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
                
                {/* Image Container - Full size with all edges visible */}
                <div 
                  className="relative max-w-full max-h-full flex items-center justify-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Image
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    width={500}
                    height={700}
                    className="max-w-full max-h-[85vh] w-auto h-auto object-contain rounded-lg shadow-2xl"
                    style={{ objectFit: 'contain' }}
                  />
                </div>
              </div>
            </m.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default function ChatTestimonials() {
  const [view, setView] = useState<"highlights" | "video">("highlights")
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
      <div className="max-w-4xl mx-auto">
        {/* Caption */}
        <m.p 
          className="text-center text-white/70 text-sm md:text-base mb-6 font-light"
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.25 }}
        >
          💬 Real messages from clients & our team.
        </m.p>

        {/* Toggle */}
        <m.div 
          className="flex justify-center mb-10"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.25, delay: 0.05 }}
        >
          <div className="inline-flex bg-white/20 backdrop-blur-md rounded-full p-1 shadow-lg">
            <button
              onClick={() => setView("highlights")}
              className={`
                px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300
                ${view === "highlights" 
                  ? "bg-white text-primary-600 shadow-md" 
                  : "text-white/80 hover:text-white"
                }
              `}
            >
              Highlights
            </button>
            <button
              onClick={() => setView("video")}
              className={`
                px-6 py-2 rounded-full text-sm font-semibold transition-all duration-300
                ${view === "video" 
                  ? "bg-white text-primary-600 shadow-md" 
                  : "text-white/80 hover:text-white"
                }
              `}
            >
              Video
            </button>
          </div>
        </m.div>

        {/* Content */}
        {view === "highlights" ? (
          <TestimonialCarousel />
        ) : (
          <m.div 
            className="bg-white/10 backdrop-blur-md rounded-3xl p-4 md:p-6 shadow-2xl border border-white/20 max-w-3xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          >
            {/* Video Preview Thumbnail */}
            <button
              onClick={() => setIsModalOpen(true)}
              className="relative w-full group cursor-pointer overflow-hidden rounded-2xl"
              style={{ paddingBottom: '56.25%' }} // 16:9 aspect ratio
            >
              {/* YouTube Thumbnail */}
              <img
                src="https://img.youtube.com/vi/f57BMy0j8VU/maxresdefault.jpg"
                alt="Client Testimonial Video"
                className="absolute top-0 left-0 w-full h-full object-cover"
              />
              
              {/* Dark Overlay */}
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-all duration-300" />
              
              {/* Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <m.div
                  className="w-20 h-20 md:w-24 md:h-24 bg-red-600 rounded-full flex items-center justify-center shadow-2xl"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                >
                  <svg
                    className="w-10 h-10 md:w-12 md:h-12 text-white ml-1"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </m.div>
              </div>
              
              {/* Title Badge */}
              <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-lg">
                <p className="text-white text-sm font-semibold">📹 Client Success Story</p>
              </div>
            </button>
          </m.div>
        )}

        {/* Video Modal */}
        <AnimatePresence>
          {isModalOpen && (
            <>
              {/* Backdrop */}
              <m.div
                className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9998]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setIsModalOpen(false)}
              />
              
              {/* Modal Container */}
              <m.div
                className="fixed inset-0 z-[9999] flex items-center justify-center p-4 md:p-8"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                onClick={() => setIsModalOpen(false)}
              >
                <div
                  className="relative w-full max-w-sm md:max-w-md lg:max-w-lg"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="absolute -top-12 right-0 text-white hover:text-gray-300 transition-colors z-10"
                    aria-label="Close video"
                  >
                    <svg
                      className="w-8 h-8"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                  
                  {/* Video Container - Vertical Format */}
                  <div className="relative bg-black rounded-2xl overflow-hidden shadow-2xl" style={{ paddingBottom: '177.78%' }}>
                    <iframe
                      className="absolute top-0 left-0 w-full h-full"
                      src="https://www.youtube.com/embed/f57BMy0j8VU?autoplay=1"
                      title="Client Success Story"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                    />
                  </div>
                </div>
              </m.div>
            </>
          )}
        </AnimatePresence>
      </div>
  )
}
