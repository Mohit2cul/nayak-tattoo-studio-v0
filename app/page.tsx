"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter, Menu, X, ChevronUp } from "lucide-react"
import Link from "next/link"

interface TattooItem {
  id: number
  title: string
  category: string
  image: string
  description: string
}

const tattooGallery: TattooItem[] = [
  {
    id: 1,
    title: "Dragon Sleeve",
    category: "Traditional",
    image: "traditional dragon sleeve tattoo with vibrant colors",
    description: "Full sleeve traditional dragon design with bold colors and intricate details",
  },
  {
    id: 2,
    title: "Portrait Realism",
    category: "Realistic",
    image: "realistic portrait tattoo of a person",
    description: "Hyper-realistic portrait tattoo showcasing incredible detail and shading",
  },
  {
    id: 3,
    title: "Geometric Mandala",
    category: "Geometric",
    image: "geometric mandala tattoo design",
    description: "Intricate geometric mandala with perfect symmetry and fine line work",
  },
  {
    id: 4,
    title: "Rose Blackwork",
    category: "Blackwork",
    image: "blackwork rose tattoo design",
    description: "Bold blackwork rose with dramatic contrast and solid fills",
  },
  {
    id: 5,
    title: "Minimalist Bird",
    category: "Fine Line",
    image: "minimalist fine line bird tattoo",
    description: "Delicate fine line bird tattoo with clean, simple lines",
  },
  {
    id: 6,
    title: "Skull Traditional",
    category: "Traditional",
    image: "traditional skull tattoo with roses",
    description: "Classic traditional skull and roses design with bold outlines",
  },
  {
    id: 7,
    title: "Lion Portrait",
    category: "Realistic",
    image: "realistic lion face tattoo",
    description: "Majestic lion portrait with incredible detail and depth",
  },
  {
    id: 8,
    title: "Sacred Geometry",
    category: "Geometric",
    image: "sacred geometry tattoo pattern",
    description: "Complex sacred geometry pattern with precise mathematical proportions",
  },
  {
    id: 9,
    title: "Tribal Sleeve",
    category: "Blackwork",
    image: "tribal blackwork sleeve tattoo",
    description: "Bold tribal sleeve design with flowing organic patterns",
  },
]

const categories = ["All", "Traditional", "Realistic", "Geometric", "Blackwork", "Fine Line"]

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const aboutRef = useRef<HTMLDivElement>(null)
  const servicesRef = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const contactRef = useRef<HTMLDivElement>(null)

  const [selectedCategory, setSelectedCategory] = useState("All")
  const [filteredTattoos, setFilteredTattoos] = useState(tattooGallery)
  const [selectedTattoo, setSelectedTattoo] = useState<TattooItem | null>(null)
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [isContactSubmitted, setIsContactSubmitted] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  const [showBackToTop, setShowBackToTop] = useState(false)

  const handleContactInputChange = (field: string, value: string) => {
    setContactForm((prev) => ({ ...prev, [field]: value }))
  }

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Here you would typically send the data to your backend
    console.log("Contact form submitted:", contactForm)
    setIsContactSubmitted(true)
    setTimeout(() => {
      setIsContactSubmitted(false)
      setContactForm({ name: "", email: "", phone: "", subject: "", message: "" })
    }, 3000)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setIsMobileMenuOpen(false)
    }
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  useEffect(() => {
    if (selectedCategory === "All") {
      setFilteredTattoos(tattooGallery)
    } else {
      setFilteredTattoos(tattooGallery.filter((tattoo) => tattoo.category === selectedCategory))
    }
  }, [selectedCategory])

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "gallery", "services", "contact"]
      const scrollPosition = window.scrollY + 100

      // Show/hide back to top button
      setShowBackToTop(window.scrollY > 500)

      // Determine active section
      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetBottom = offsetTop + element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    // GSAP animations
    if (typeof window !== "undefined" && window.gsap) {
      const gsap = window.gsap
      const ScrollTrigger = window.ScrollTrigger

      gsap.registerPlugin(ScrollTrigger)

      // Hero section animations
      gsap.fromTo(".hero-title", { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 1, ease: "power2.out" })

      gsap.fromTo(
        ".hero-subtitle",
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 0.3, ease: "power2.out" },
      )

      gsap.fromTo(
        ".hero-cta",
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.8, delay: 0.6, ease: "back.out(1.7)" },
      )

      // About section scroll animation
      gsap.fromTo(
        ".about-content",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: ".about-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Services cards animation
      gsap.fromTo(
        ".service-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: ".services-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Gallery filter buttons animation
      gsap.fromTo(
        ".gallery-filter",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".gallery-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Gallery items animation
      gsap.fromTo(
        ".gallery-item",
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".gallery-grid",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Contact section animations
      gsap.fromTo(
        ".contact-info",
        { opacity: 0, x: -50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )

      gsap.fromTo(
        ".contact-form",
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          scrollTrigger: {
            trigger: ".contact-section",
            start: "top 80%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )

      // Footer animation
      gsap.fromTo(
        ".footer-content",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: ".footer-section",
            start: "top 90%",
            end: "bottom 20%",
            toggleActions: "play none none reverse",
          },
        },
      )
    }
  }, [])

  useEffect(() => {
    if (typeof window !== "undefined" && window.gsap) {
      const gsap = window.gsap

      gsap.fromTo(
        ".gallery-item",
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" },
      )
    }
  }, [filteredTattoos])

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                <span className="text-secondary-foreground font-bold text-lg">N</span>
              </div>
              <span className="text-xl font-heading font-bold text-foreground">Nayak Tattoo Studio</span>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => scrollToSection("home")}
                className={`transition-colors ${
                  activeSection === "home" ? "text-secondary" : "text-foreground hover:text-secondary"
                }`}
              >
                Home
              </button>
              <button
                onClick={() => scrollToSection("about")}
                className={`transition-colors ${
                  activeSection === "about" ? "text-secondary" : "text-foreground hover:text-secondary"
                }`}
              >
                About
              </button>
              <button
                onClick={() => scrollToSection("gallery")}
                className={`transition-colors ${
                  activeSection === "gallery" ? "text-secondary" : "text-foreground hover:text-secondary"
                }`}
              >
                Gallery
              </button>
              <button
                onClick={() => scrollToSection("services")}
                className={`transition-colors ${
                  activeSection === "services" ? "text-secondary" : "text-foreground hover:text-secondary"
                }`}
              >
                Services
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className={`transition-colors ${
                  activeSection === "contact" ? "text-secondary" : "text-foreground hover:text-secondary"
                }`}
              >
                Contact
              </button>
              <Link href="/booking">
                <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground animate-pulse-glow">
                  Book Appointment
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground hover:text-secondary"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Navigation Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <button
                  onClick={() => scrollToSection("home")}
                  className={`block px-3 py-2 text-base font-medium transition-colors w-full text-left ${
                    activeSection === "home" ? "text-secondary" : "text-foreground hover:text-secondary"
                  }`}
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className={`block px-3 py-2 text-base font-medium transition-colors w-full text-left ${
                    activeSection === "about" ? "text-secondary" : "text-foreground hover:text-secondary"
                  }`}
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("gallery")}
                  className={`block px-3 py-2 text-base font-medium transition-colors w-full text-left ${
                    activeSection === "gallery" ? "text-secondary" : "text-foreground hover:text-secondary"
                  }`}
                >
                  Gallery
                </button>
                <button
                  onClick={() => scrollToSection("services")}
                  className={`block px-3 py-2 text-base font-medium transition-colors w-full text-left ${
                    activeSection === "services" ? "text-secondary" : "text-foreground hover:text-secondary"
                  }`}
                >
                  Services
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className={`block px-3 py-2 text-base font-medium transition-colors w-full text-left ${
                    activeSection === "contact" ? "text-secondary" : "text-foreground hover:text-secondary"
                  }`}
                >
                  Contact
                </button>
                <div className="px-3 py-2">
                  <Link href="/booking" onClick={() => setIsMobileMenuOpen(false)}>
                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                      Book Appointment
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Back to Top Button */}
      {showBackToTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 z-40 bg-secondary hover:bg-secondary/90 text-secondary-foreground rounded-full w-12 h-12 p-0 shadow-lg animate-pulse-glow"
          size="icon"
        >
          <ChevronUp className="w-6 h-6" />
        </Button>
      )}

      {/* Hero Section */}
      <section
        id="home"
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card opacity-90"></div>
        <div className="absolute inset-0">
          <img
            src="/dark-tattoo-studio-interior-with-artistic-lighting.png"
            alt="Tattoo Studio Interior"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
          <h1 className="hero-title text-5xl md:text-7xl font-heading font-bold text-foreground mb-6">
            NAYAK
            <span className="block text-secondary">TATTOO STUDIO</span>
          </h1>
          <p className="hero-subtitle text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Where Art Meets Skin. Professional tattoo artists creating custom designs that tell your story.
          </p>
          <div className="hero-cta flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button
                size="lg"
                className="bg-secondary hover:bg-secondary/90 text-secondary-foreground text-lg px-8 py-3"
              >
                Book Your Session
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("gallery")}
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-lg px-8 py-3 bg-transparent"
            >
              View Gallery
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="about-section py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="about-content">
              <Badge className="mb-4 bg-secondary text-secondary-foreground">About Us</Badge>
              <h2 className="text-4xl font-heading font-bold text-card-foreground mb-6">
                Crafting Stories Through Ink
              </h2>
              <p className="text-lg text-muted-foreground mb-6">
                At Nayak Tattoo Studio, we believe every tattoo tells a story. Our team of experienced artists combines
                traditional techniques with modern artistry to create unique, personalized designs that reflect your
                individual journey.
              </p>
              <div className="grid grid-cols-2 gap-6 mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-secondary mb-2">500+</h3>
                  <p className="text-muted-foreground">Happy Clients</p>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary mb-2">5+</h3>
                  <p className="text-muted-foreground">Years Experience</p>
                </div>
              </div>
              <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                Learn More About Us
              </Button>
            </div>
            <div className="relative">
              <img
                src="/professional-tattoo-artist-working-on-detailed-tat.png"
                alt="Tattoo Artist at Work"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" ref={galleryRef} className="gallery-section py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">Our Work</Badge>
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">Tattoo Gallery</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Explore our diverse portfolio of custom tattoos and artistic creations
            </p>
          </div>

          {/* Gallery Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={`gallery-filter ${
                  selectedCategory === category
                    ? "bg-secondary text-secondary-foreground"
                    : "border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                }`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Gallery Grid */}
          <div className="gallery-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTattoos.map((tattoo) => (
              <Dialog key={tattoo.id}>
                <DialogTrigger asChild>
                  <Card className="gallery-item bg-card border-border hover:border-secondary transition-all duration-300 cursor-pointer group overflow-hidden">
                    <CardContent className="p-0">
                      <div className="relative overflow-hidden">
                        <img
                          src={`/abstract-geometric-shapes.png?key=we5bs&height=400&width=400&query=${tattoo.image}`}
                          alt={tattoo.title}
                          className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="absolute bottom-4 left-4 right-4">
                            <h3 className="text-xl font-heading font-bold text-foreground mb-1">{tattoo.title}</h3>
                            <Badge className="bg-secondary text-secondary-foreground">{tattoo.category}</Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                <DialogContent className="max-w-4xl bg-card border-border">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <img
                        src={`/abstract-geometric-shapes.png?key=hve4h&height=600&width=600&query=${tattoo.image}`}
                        alt={tattoo.title}
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <Badge className="mb-4 bg-secondary text-secondary-foreground w-fit">{tattoo.category}</Badge>
                      <h3 className="text-3xl font-heading font-bold text-card-foreground mb-4">{tattoo.title}</h3>
                      <p className="text-muted-foreground mb-6 text-lg">{tattoo.description}</p>
                      <div className="space-y-4">
                        <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground">
                          Book Similar Design
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                        >
                          Get Quote
                        </Button>
                      </div>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
          </div>

          {/* Gallery CTA */}
          <div className="text-center mt-16">
            <p className="text-lg text-muted-foreground mb-6">
              Don't see what you're looking for? We create custom designs for every client.
            </p>
            <Button className="bg-secondary hover:bg-secondary/90 text-secondary-foreground">
              Request Custom Design
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" ref={servicesRef} className="services-section py-20 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">Our Services</Badge>
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">Professional Tattoo Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              From custom designs to cover-ups, we offer a full range of professional tattoo services
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Custom Designs",
                description: "Unique, personalized tattoos designed specifically for you",
                image: "custom tattoo design sketches and artwork",
              },
              {
                title: "Traditional Tattoos",
                description: "Classic tattoo styles with bold lines and vibrant colors",
                image: "traditional style tattoo with bold colors",
              },
              {
                title: "Realistic Portraits",
                description: "Detailed portrait tattoos with incredible realism",
                image: "realistic portrait tattoo artwork",
              },
              {
                title: "Cover-ups",
                description: "Transform old tattoos into beautiful new artwork",
                image: "before and after tattoo cover-up transformation",
              },
              {
                title: "Blackwork",
                description: "Bold black ink designs and geometric patterns",
                image: "geometric blackwork tattoo design",
              },
              {
                title: "Fine Line",
                description: "Delicate, minimalist tattoos with precise detail",
                image: "delicate fine line tattoo artwork",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className="service-card bg-card border-border hover:border-secondary transition-all duration-300 group"
              >
                <CardContent className="p-6">
                  <div className="mb-4 overflow-hidden rounded-lg">
                    <img
                      src={`/abstract-geometric-shapes.png?height=200&width=300&query=${service.image}`}
                      alt={service.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <h3 className="text-xl font-heading font-bold text-card-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <Button
                    variant="outline"
                    className="w-full border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                  >
                    Learn More
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={contactRef} className="contact-section py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-secondary text-secondary-foreground">Get In Touch</Badge>
            <h2 className="text-4xl font-heading font-bold text-foreground mb-4">Contact Us</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to start your tattoo journey? Get in touch with us for consultations, questions, or to book your
              appointment.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="contact-info space-y-8">
              <div>
                <h3 className="text-2xl font-heading font-bold text-foreground mb-6">Visit Our Studio</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <MapPin className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Address</h4>
                      <p className="text-muted-foreground">
                        123 Ink Street, Art District
                        <br />
                        Mumbai, Maharashtra 400001
                        <br />
                        India
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Phone className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Phone</h4>
                      <p className="text-muted-foreground">+91 98765 43210</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Mail className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Email</h4>
                      <p className="text-muted-foreground">info@nayaktattoostudio.com</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <Clock className="w-6 h-6 text-secondary mt-1 flex-shrink-0" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-1">Studio Hours</h4>
                      <div className="text-muted-foreground space-y-1">
                        <p>Monday - Saturday: 11:00 AM - 9:00 PM</p>
                        <p>Sunday: 12:00 PM - 7:00 PM</p>
                        <p className="text-sm text-secondary">Walk-ins welcome, appointments preferred</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div>
                <h3 className="text-xl font-heading font-bold text-foreground mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                  >
                    <Instagram className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                  >
                    <Facebook className="w-5 h-5" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                  >
                    <Twitter className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="contact-form bg-card border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-heading font-bold text-card-foreground mb-6">Send us a Message</h3>

                {isContactSubmitted ? (
                  <div className="text-center py-8">
                    <div className="w-16 h-16 bg-secondary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Mail className="w-8 h-8 text-secondary" />
                    </div>
                    <h4 className="text-xl font-semibold text-card-foreground mb-2">Message Sent!</h4>
                    <p className="text-muted-foreground">
                      Thank you for reaching out. We'll get back to you within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="contact-name" className="text-card-foreground">
                          Name *
                        </Label>
                        <Input
                          id="contact-name"
                          value={contactForm.name}
                          onChange={(e) => handleContactInputChange("name", e.target.value)}
                          className="mt-2"
                          placeholder="Your full name"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-email" className="text-card-foreground">
                          Email *
                        </Label>
                        <Input
                          id="contact-email"
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => handleContactInputChange("email", e.target.value)}
                          className="mt-2"
                          placeholder="your.email@example.com"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <Label htmlFor="contact-phone" className="text-card-foreground">
                          Phone
                        </Label>
                        <Input
                          id="contact-phone"
                          value={contactForm.phone}
                          onChange={(e) => handleContactInputChange("phone", e.target.value)}
                          className="mt-2"
                          placeholder="Your phone number"
                        />
                      </div>
                      <div>
                        <Label htmlFor="contact-subject" className="text-card-foreground">
                          Subject
                        </Label>
                        <Input
                          id="contact-subject"
                          value={contactForm.subject}
                          onChange={(e) => handleContactInputChange("subject", e.target.value)}
                          className="mt-2"
                          placeholder="What's this about?"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="contact-message" className="text-card-foreground">
                        Message *
                      </Label>
                      <Textarea
                        id="contact-message"
                        value={contactForm.message}
                        onChange={(e) => handleContactInputChange("message", e.target.value)}
                        className="mt-2 min-h-32"
                        placeholder="Tell us about your tattoo idea, questions, or how we can help you..."
                        required
                      />
                    </div>

                    <Button
                      type="submit"
                      className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground"
                      disabled={!contactForm.name || !contactForm.email || !contactForm.message}
                    >
                      Send Message
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-secondary">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-heading font-bold text-secondary-foreground mb-4">
            Ready to Get Your Next Tattoo?
          </h2>
          <p className="text-xl text-secondary-foreground/80 mb-8">
            Book a consultation with our expert artists and bring your vision to life
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking">
              <Button size="lg" className="bg-background text-foreground hover:bg-background/90 text-lg px-8 py-3">
                Book Consultation
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground hover:text-secondary text-lg px-8 py-3 bg-transparent"
            >
              Call Us Now
            </Button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="footer-section bg-card border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="footer-content grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Studio Info */}
            <div className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
                  <span className="text-secondary-foreground font-bold text-lg">N</span>
                </div>
                <span className="text-xl font-heading font-bold text-card-foreground">Nayak Tattoo Studio</span>
              </div>
              <p className="text-muted-foreground">
                Professional tattoo artists creating custom designs that tell your story. Where art meets skin.
              </p>
              <div className="flex space-x-4">
                <Button
                  variant="outline"
                  size="icon"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                >
                  <Instagram className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                >
                  <Facebook className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground bg-transparent"
                >
                  <Twitter className="w-4 h-4" />
                </Button>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-heading font-bold text-card-foreground mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <button
                    onClick={() => scrollToSection("home")}
                    className="text-muted-foreground hover:text-secondary transition-colors"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("about")}
                    className="text-muted-foreground hover:text-secondary transition-colors"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("gallery")}
                    className="text-muted-foreground hover:text-secondary transition-colors"
                  >
                    Gallery
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("services")}
                    className="text-muted-foreground hover:text-secondary transition-colors"
                  >
                    Services
                  </button>
                </li>
                <li>
                  <Link href="/booking" className="text-muted-foreground hover:text-secondary transition-colors">
                    Book Appointment
                  </Link>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h3 className="text-lg font-heading font-bold text-card-foreground mb-4">Services</h3>
              <ul className="space-y-2">
                <li>
                  <span className="text-muted-foreground">Custom Designs</span>
                </li>
                <li>
                  <span className="text-muted-foreground">Traditional Tattoos</span>
                </li>
                <li>
                  <span className="text-muted-foreground">Realistic Portraits</span>
                </li>
                <li>
                  <span className="text-muted-foreground">Cover-ups</span>
                </li>
                <li>
                  <span className="text-muted-foreground">Blackwork & Fine Line</span>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h3 className="text-lg font-heading font-bold text-card-foreground mb-4">Contact Info</h3>
              <div className="space-y-3">
                <div className="flex items-start space-x-2">
                  <MapPin className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">
                    123 Ink Street, Art District
                    <br />
                    Mumbai, Maharashtra 400001
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">+91 98765 43210</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-secondary flex-shrink-0" />
                  <span className="text-muted-foreground text-sm">info@nayaktattoostudio.com</span>
                </div>
                <div className="flex items-start space-x-2">
                  <Clock className="w-4 h-4 text-secondary mt-1 flex-shrink-0" />
                  <div className="text-muted-foreground text-sm">
                    <p>Mon-Sat: 11AM-9PM</p>
                    <p>Sun: 12PM-7PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Bottom */}
          <div className="border-t border-border mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-muted-foreground text-sm">© 2024 Nayak Tattoo Studio. All rights reserved.</p>
              <div className="flex space-x-6 text-sm">
                <Link href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                  Privacy Policy
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                  Terms of Service
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-secondary transition-colors">
                  Aftercare Guide
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
