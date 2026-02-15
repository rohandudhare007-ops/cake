import { useEffect, useRef, useState } from 'react'
import './App.css'
import { 
  Heart, 
  Cake, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  Instagram, 
  Facebook, 
  Star,
  Check,
  ArrowRight,
  Menu,
  X
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'

// Floating Heart Particle Component
const FloatingHeart = ({ delay, left }: { delay: number; left: string }) => (
  <div 
    className="fixed pointer-events-none z-10 animate-heart-float"
    style={{ 
      left, 
      animationDelay: `${delay}s`,
      animationDuration: `${8 + Math.random() * 4}s`
    }}
  >
    <Heart 
      className="text-blush fill-blush/30" 
      size={16 + Math.random() * 20} 
    />
  </div>
)

// Scroll Progress Bar
const ScrollProgress = () => {
  const [progress, setProgress] = useState(0)
  
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrollPercent = (scrollTop / docHeight) * 100
      setProgress(scrollPercent)
    }
    
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  return (
    <div className="fixed top-0 left-0 w-full h-1 z-[100]">
      <div 
        className="h-full bg-tangerine transition-all duration-100"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

// Navigation Component
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setIsMobileMenuOpen(false)
    }
  }
  
  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      isScrolled ? 'bg-white/80 backdrop-blur-lg shadow-sm py-3' : 'bg-transparent py-6'
    }`}>
      <div className="w-full px-6 lg:px-12 flex items-center justify-between">
        <a href="#" className="font-heading font-bold text-xl text-espresso">
          HarshusCakes
        </a>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('flavors')} className="font-accent text-xs uppercase tracking-widest text-espresso hover:text-tangerine transition-colors">
            Cakes
          </button>
          <button onClick={() => scrollToSection('occasions')} className="font-accent text-xs uppercase tracking-widest text-espresso hover:text-tangerine transition-colors">
            Occasions
          </button>
          <button onClick={() => scrollToSection('how-to-order')} className="font-accent text-xs uppercase tracking-widest text-espresso hover:text-tangerine transition-colors">
            Order
          </button>
          <button onClick={() => scrollToSection('contact')} className="font-accent text-xs uppercase tracking-widest text-espresso hover:text-tangerine transition-colors">
            Contact
          </button>
          <button onClick={() => scrollToSection('contact')} className="btn-primary">
            Order Now
          </button>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-espresso"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-lg shadow-lg py-6 px-6 flex flex-col gap-4">
          <button onClick={() => scrollToSection('flavors')} className="font-accent text-xs uppercase tracking-widest text-espresso py-2 text-left">
            Cakes
          </button>
          <button onClick={() => scrollToSection('occasions')} className="font-accent text-xs uppercase tracking-widest text-espresso py-2 text-left">
            Occasions
          </button>
          <button onClick={() => scrollToSection('how-to-order')} className="font-accent text-xs uppercase tracking-widest text-espresso py-2 text-left">
            Order
          </button>
          <button onClick={() => scrollToSection('contact')} className="font-accent text-xs uppercase tracking-widest text-espresso py-2 text-left">
            Contact
          </button>
          <button onClick={() => scrollToSection('contact')} className="btn-primary w-full text-center">
            Order Now
          </button>
        </div>
      )}
    </nav>
  )
}

// Hero Section
const HeroSection = () => {
  const [isLoaded, setIsLoaded] = useState(false)
  
  useEffect(() => {
    setIsLoaded(true)
  }, [])
  
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }
  
  return (
    <section className="min-h-screen w-full relative flex items-center overflow-hidden">
      {/* Sparkle decorations */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <Sparkles 
            key={i}
            className={`absolute text-tangerine/40 animate-sparkle`}
            style={{
              top: `${15 + i * 15}%`,
              left: `${10 + i * 15}%`,
              animationDelay: `${i * 0.3}s`
            }}
            size={20 + i * 4}
          />
        ))}
      </div>
      
      <div className="w-full px-6 lg:px-12 py-24 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className={`space-y-8 transition-all duration-700 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <div className="space-y-4">
            <span className="font-accent text-xs uppercase tracking-[0.2em] text-tangerine">
              Premium Bakery
            </span>
            <h1 className="font-heading font-bold text-espresso leading-[0.95]" style={{ fontSize: 'clamp(44px, 5vw, 76px)' }}>
              Love at<br />first bite.
            </h1>
            <p className="section-subtitle max-w-md">
              Freshly baked, beautifully decorated, and made to match your moment. Every cake tells a story of flavor, creativity, and passion.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button onClick={() => scrollToSection('flavors')} className="btn-primary">
              Explore Cakes
            </button>
            <button onClick={() => scrollToSection('contact')} className="btn-secondary">
              Custom Order
            </button>
          </div>
        </div>
        
        {/* Right Image */}
        <div className={`relative transition-all duration-700 delay-200 ${isLoaded ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <div className="relative animate-float-slow">
            <div className="card-luxury aspect-[4/5] relative overflow-hidden">
              <img 
                src="/hero-cake.jpg" 
                alt="Beautiful strawberry cake" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-tangerine/20 rounded-full blur-2xl" />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-blush/40 rounded-full blur-3xl" />
          </div>
          
          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-card animate-float">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-tangerine/10 rounded-full flex items-center justify-center">
                <Cake className="text-tangerine" size={24} />
              </div>
              <div>
                <p className="font-heading font-semibold text-espresso">500+</p>
                <p className="font-accent text-xs uppercase tracking-wider text-espresso-muted">Happy Customers</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Heart icon decoration */}
      <Heart className="absolute top-24 right-12 text-tangerine/30 animate-pulse" size={32} />
    </section>
  )
}

// Signature Cake Section
const SignatureSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])
  
  return (
    <section ref={sectionRef} className="min-h-screen w-full relative flex items-center py-24">
      <div className="w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <div className="card-luxury aspect-[4/5] relative overflow-hidden">
            <img 
              src="/signature-berry.jpg" 
              alt="Berry Bliss Cake" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-blush/30 rounded-full blur-3xl" />
        </div>
        
        {/* Right Content */}
        <div className={`space-y-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <div className="space-y-4">
            <span className="font-accent text-xs uppercase tracking-[0.2em] text-tangerine">
              Signature
            </span>
            <h2 className="section-title">Berry Bliss</h2>
            <p className="section-subtitle max-w-md">
              Vanilla sponge, mixed berry compote, whipped cream, and a crown of fresh strawberries. A modern classic for birthdays, anniversaries, and "just because" moments.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => toast.success('Added to cart! Proceed to checkout.')}
              className="btn-primary"
            >
              Order This Cake
            </button>
          </div>
          
          {/* Features */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            {['Eggless Option', 'Fresh Ingredients', 'Same Day Delivery', 'Custom Design'].map((feature, i) => (
              <div key={i} className="flex items-center gap-2">
                <Check className="text-tangerine" size={16} />
                <span className="font-body text-sm text-espresso">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <Heart className="absolute top-24 right-12 text-tangerine/20" size={28} />
    </section>
  )
}

// Flavor Menu Section
const FlavorMenuSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])
  
  const flavors = [
    { name: 'Classic Vanilla', image: '/flavor-vanilla.jpg' },
    { name: 'Rich Chocolate', image: '/flavor-chocolate.jpg' },
    { name: 'Strawberry Cream', image: '/flavor-strawberry.jpg' },
    { name: 'Red Velvet', image: '/flavor-redvelvet.jpg' },
    { name: 'Coffee Caramel', image: '/flavor-coffee.jpg' },
    { name: 'Lemon Zest', image: '/flavor-lemon.jpg' },
    { name: 'Pistachio Rose', image: '/flavor-pistachio.jpg' },
    { name: 'Cookies & Cream', image: '/flavor-cookies.jpg' },
    { name: 'Seasonal Special', image: '/flavor-seasonal.jpg' },
  ]
  
  return (
    <section id="flavors" ref={sectionRef} className="w-full py-24">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="font-accent text-xs uppercase tracking-[0.2em] text-tangerine">
            Our Menu
          </span>
          <h2 className="section-title mt-2">Pick a flavor</h2>
          <p className="section-subtitle mt-4">
            From timeless classics to bold new tastes—each cake is baked to order with real ingredients.
          </p>
        </div>
        
        {/* Flavor Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {flavors.map((flavor, i) => (
            <div 
              key={i}
              className={`group cursor-pointer transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="relative rounded-3xl overflow-hidden aspect-square mb-4 image-hover-zoom">
                <img 
                  src={flavor.image} 
                  alt={flavor.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button 
                    onClick={() => toast.success(`${flavor.name} added to cart!`)}
                    className="w-full btn-primary text-center text-[10px] py-3"
                  >
                    Order Now
                  </button>
                </div>
              </div>
              <h3 className="font-heading font-semibold text-espresso text-lg">{flavor.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Occasions Section
const OccasionsSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])
  
  return (
    <section id="occasions" ref={sectionRef} className="min-h-screen w-full relative flex items-center py-24">
      <div className="w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className={`space-y-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <div className="space-y-4">
            <span className="font-accent text-xs uppercase tracking-[0.2em] text-tangerine">
              Celebrations
            </span>
            <h2 className="section-title">Cakes for every moment</h2>
            <p className="section-subtitle max-w-md">
              Birthdays, anniversaries, graduations, or a quiet Tuesday—there's a cake that fits the mood.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => toast.info('Birthday cakes collection coming soon!')}
              className="btn-primary"
            >
              Birthday Cakes
            </button>
            <button 
              onClick={() => toast.info('Anniversary cakes collection coming soon!')}
              className="btn-secondary"
            >
              Anniversary Cakes
            </button>
          </div>
          
          {/* Occasion types */}
          <div className="flex flex-wrap gap-3 pt-4">
            {['Weddings', 'Baby Showers', 'Corporate', 'Festivals'].map((occasion, i) => (
              <span 
                key={i} 
                className="px-4 py-2 bg-white/60 rounded-full font-accent text-xs uppercase tracking-wider text-espresso"
              >
                {occasion}
              </span>
            ))}
          </div>
        </div>
        
        {/* Right Image */}
        <div className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <div className="card-luxury aspect-[4/5] relative overflow-hidden">
            <img 
              src="/occasions-cake.jpg" 
              alt="Celebration Cake" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -top-6 -left-6 w-40 h-40 bg-tangerine/20 rounded-full blur-3xl" />
        </div>
      </div>
      
      <Heart className="absolute bottom-24 left-12 text-blush fill-blush/40" size={32} />
    </section>
  )
}

// Cake Sizes Section
const SizesSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])
  
  const sizes = [
    { name: 'Small', servings: '1-2 people', price: 'From ₹599' },
    { name: 'Medium', servings: '4-6 people', price: 'From ₹1,199' },
    { name: 'Large', servings: '8-10 people', price: 'From ₹1,999' },
  ]
  
  return (
    <section ref={sectionRef} className="min-h-screen w-full relative flex items-center py-24">
      <div className="w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Image */}
        <div className={`relative transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <div className="card-luxury aspect-[4/5] relative overflow-hidden">
            <img 
              src="/sizes-cake.jpg" 
              alt="Cake Sizes" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-6 -right-6 w-40 h-40 bg-blush/40 rounded-full blur-3xl" />
        </div>
        
        {/* Right Content */}
        <div className={`space-y-8 transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <div className="space-y-4">
            <span className="font-accent text-xs uppercase tracking-[0.2em] text-tangerine">
              Pricing
            </span>
            <h2 className="section-title">The perfect size</h2>
            <p className="section-subtitle max-w-md">
              Choose the perfect size for your celebration. All cakes are made fresh to order.
            </p>
          </div>
          
          {/* Size Cards */}
          <div className="space-y-4">
            {sizes.map((size, i) => (
              <div 
                key={i}
                className="bg-white/70 backdrop-blur-sm rounded-3xl p-6 flex items-center justify-between hover:bg-white transition-colors cursor-pointer group"
              >
                <div>
                  <h3 className="font-heading font-semibold text-espresso text-lg">{size.name}</h3>
                  <p className="font-body text-sm text-espresso-muted">{size.servings}</p>
                </div>
                <div className="text-right">
                  <p className="font-heading font-bold text-tangerine">{size.price}</p>
                  <ArrowRight className="inline-block text-espresso-muted group-hover:text-tangerine group-hover:translate-x-1 transition-all" size={16} />
                </div>
              </div>
            ))}
          </div>
          
          <button 
            onClick={() => toast.success('Redirecting to order page...')}
            className="btn-primary"
          >
            Choose Size & Order
          </button>
        </div>
      </div>
    </section>
  )
}

// Customization Section
const CustomizationSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])
  
  return (
    <section ref={sectionRef} className="min-h-screen w-full relative flex items-center py-24">
      <div className="w-full px-6 lg:px-12 grid lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className={`space-y-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
          <div className="space-y-4">
            <span className="font-accent text-xs uppercase tracking-[0.2em] text-tangerine">
              Personalize
            </span>
            <h2 className="section-title">Make it yours</h2>
            <p className="section-subtitle max-w-md">
              Add a name, pick a theme, choose colors, and select toppings. We'll bake it exactly how you imagine.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => toast.info('Customization studio coming soon!')}
              className="btn-primary"
            >
              Start Customizing
            </button>
            <button 
              onClick={() => toast.info('Gallery coming soon!')}
              className="btn-secondary"
            >
              See Examples
            </button>
          </div>
          
          {/* Customization options */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            {['Name/Message', 'Color Theme', 'Toppings', 'Photo Print'].map((option, i) => (
              <div key={i} className="flex items-center gap-3 bg-white/50 rounded-2xl p-4">
                <div className="w-10 h-10 bg-tangerine/10 rounded-full flex items-center justify-center">
                  <Sparkles className="text-tangerine" size={18} />
                </div>
                <span className="font-body text-sm text-espresso">{option}</span>
              </div>
            ))}
          </div>
        </div>
        
        {/* Right Image */}
        <div className={`relative transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
          <div className="card-luxury aspect-[4/5] relative overflow-hidden">
            <img 
              src="/custom-cake.jpg" 
              alt="Custom Cake" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -top-6 -right-6 w-40 h-40 bg-tangerine/20 rounded-full blur-3xl" />
        </div>
      </div>
      
      <Heart className="absolute top-24 right-24 text-tangerine/20" size={28} />
    </section>
  )
}

// How to Order Section
const HowToOrderSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])
  
  const steps = [
    {
      icon: <Cake className="text-tangerine" size={28} />,
      title: 'Choose your cake',
      description: 'Browse flavors, sizes, and occasions.',
    },
    {
      icon: <Sparkles className="text-tangerine" size={28} />,
      title: 'Add your message',
      description: 'Names, dates, and small notes—neatly written.',
    },
    {
      icon: <Check className="text-tangerine" size={28} />,
      title: 'Confirm & relax',
      description: 'We bake, decorate, and deliver on time.',
    },
  ]
  
  return (
    <section id="how-to-order" ref={sectionRef} className="w-full py-24">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="font-accent text-xs uppercase tracking-[0.2em] text-tangerine">
            Simple Process
          </span>
          <h2 className="section-title mt-2">How to order</h2>
          <p className="section-subtitle mt-4">
            No complicated forms. Just pick, personalize, and we'll handle the rest.
          </p>
        </div>
        
        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => (
            <div 
              key={i}
              className={`bg-white/70 backdrop-blur-sm rounded-4xl p-8 text-center hover:bg-white transition-all duration-500 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              <div className="w-16 h-16 bg-tangerine/10 rounded-full flex items-center justify-center mx-auto mb-6">
                {step.icon}
              </div>
              <div className="w-8 h-8 bg-tangerine text-white rounded-full flex items-center justify-center font-heading font-bold text-sm mx-auto -mt-14 mb-6 border-4 border-white">
                {i + 1}
              </div>
              <h3 className="font-heading font-semibold text-espresso text-xl mb-3">{step.title}</h3>
              <p className="font-body text-sm text-espresso-muted">{step.description}</p>
            </div>
          ))}
        </div>
        
        {/* CTA */}
        <div className={`text-center mt-12 transition-all duration-700 delay-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <button 
            onClick={() => {
              const element = document.getElementById('contact')
              element?.scrollIntoView({ behavior: 'smooth' })
            }}
            className="btn-primary"
          >
            Start Your Order
          </button>
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
const TestimonialsSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])
  
  const testimonials = [
    {
      quote: "The red velvet was perfect—soft, moist, and beautifully decorated. Everyone loved it!",
      name: "Ayesha R.",
      occasion: "Birthday Celebration",
      rating: 5,
    },
    {
      quote: "My daughter's birthday cake was the highlight of the party. Thank you HarshusCakes!",
      name: "Priya M.",
      occasion: "Kids Birthday",
      rating: 5,
    },
    {
      quote: "Reliable, tasty, and always on time. Our go-to bakery for all celebrations.",
      name: "Rahul K.",
      occasion: "Anniversary",
      rating: 5,
    },
    {
      quote: "The customization options made it feel truly personal. Highly recommend!",
      name: "Sneha T.",
      occasion: "Wedding",
      rating: 5,
    },
  ]
  
  return (
    <section ref={sectionRef} className="w-full py-24">
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div className={`text-center max-w-2xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="font-accent text-xs uppercase tracking-[0.2em] text-tangerine">
            Reviews
          </span>
          <h2 className="section-title mt-2">People love HarshusCakes</h2>
          <p className="section-subtitle mt-4">
            Real moments, real flavors, real smiles.
          </p>
        </div>
        
        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {testimonials.map((testimonial, i) => (
            <div 
              key={i}
              className={`bg-white/70 backdrop-blur-sm rounded-4xl p-8 hover:bg-white transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, j) => (
                  <Star key={j} className="text-tangerine fill-tangerine" size={16} />
                ))}
              </div>
              
              <p className="font-body text-espresso mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>
              
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blush rounded-full flex items-center justify-center">
                  <span className="font-heading font-semibold text-espresso">
                    {testimonial.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-espresso text-sm">{testimonial.name}</p>
                  <p className="font-accent text-xs uppercase tracking-wider text-espresso-muted">{testimonial.occasion}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Contact Section
const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    cakeType: '',
    flavor: '',
    message: '',
  })
  
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    
    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }
    
    return () => observer.disconnect()
  }, [])
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    toast.success('Order request submitted! We will contact you soon.')
    setFormData({ name: '', phone: '', cakeType: '', flavor: '', message: '' })
  }
  
  return (
    <section id="contact" ref={sectionRef} className="w-full py-24">
      <div className="w-full px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Left Content */}
          <div className={`space-y-8 transition-all duration-700 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
            <div className="space-y-4">
              <span className="font-accent text-xs uppercase tracking-[0.2em] text-tangerine">
                Get In Touch
              </span>
              <h2 className="section-title">Let's bake something special</h2>
              <p className="section-subtitle max-w-md">
                Tell us what you need—flavor, size, date, and any details. We'll confirm quickly and deliver fresh.
              </p>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-tangerine/10 rounded-full flex items-center justify-center">
                  <Phone className="text-tangerine" size={20} />
                </div>
                <div>
                  <p className="font-accent text-xs uppercase tracking-wider text-espresso-muted">WhatsApp / Call</p>
                  <p className="font-body text-espresso">+91-XXXX-XXX-XXX</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-tangerine/10 rounded-full flex items-center justify-center">
                  <Mail className="text-tangerine" size={20} />
                </div>
                <div>
                  <p className="font-accent text-xs uppercase tracking-wider text-espresso-muted">Email</p>
                  <p className="font-body text-espresso">hello@harshuscakes.in</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-tangerine/10 rounded-full flex items-center justify-center">
                  <MapPin className="text-tangerine" size={20} />
                </div>
                <div>
                  <p className="font-accent text-xs uppercase tracking-wider text-espresso-muted">Delivery</p>
                  <p className="font-body text-espresso">Same-day available in select areas</p>
                </div>
              </div>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="w-12 h-12 bg-white/70 rounded-full flex items-center justify-center hover:bg-tangerine hover:text-white transition-colors text-espresso">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-12 h-12 bg-white/70 rounded-full flex items-center justify-center hover:bg-tangerine hover:text-white transition-colors text-espresso">
                <Facebook size={20} />
              </a>
            </div>
          </div>
          
          {/* Right Form */}
          <div className={`transition-all duration-700 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
            <form onSubmit={handleSubmit} className="bg-white/70 backdrop-blur-sm rounded-4xl p-8 space-y-6">
              <h3 className="font-heading font-semibold text-espresso text-xl mb-6">Place Your Order</h3>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-accent text-xs uppercase tracking-wider text-espresso-muted block mb-2">Name</label>
                  <Input 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    placeholder="Your name"
                    className="bg-white border-espresso/10 rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="font-accent text-xs uppercase tracking-wider text-espresso-muted block mb-2">Phone</label>
                  <Input 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="Your phone"
                    className="bg-white border-espresso/10 rounded-xl"
                    required
                  />
                </div>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="font-accent text-xs uppercase tracking-wider text-espresso-muted block mb-2">Cake Type</label>
                  <Input 
                    value={formData.cakeType}
                    onChange={(e) => setFormData({...formData, cakeType: e.target.value})}
                    placeholder="e.g. Birthday, Wedding"
                    className="bg-white border-espresso/10 rounded-xl"
                  />
                </div>
                <div>
                  <label className="font-accent text-xs uppercase tracking-wider text-espresso-muted block mb-2">Flavor</label>
                  <Input 
                    value={formData.flavor}
                    onChange={(e) => setFormData({...formData, flavor: e.target.value})}
                    placeholder="e.g. Chocolate, Vanilla"
                    className="bg-white border-espresso/10 rounded-xl"
                  />
                </div>
              </div>
              
              <div>
                <label className="font-accent text-xs uppercase tracking-wider text-espresso-muted block mb-2">Message</label>
                <Textarea 
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  placeholder="Any special requests or details..."
                  className="bg-white border-espresso/10 rounded-xl min-h-[100px]"
                />
              </div>
              
              <Button type="submit" className="w-full btn-primary border-0">
                Place Order
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

// Footer
const Footer = () => (
  <footer className="w-full py-12 border-t border-espresso/10">
    <div className="w-full px-6 lg:px-12">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-center md:text-left">
          <h3 className="font-heading font-bold text-xl text-espresso mb-2">HarshusCakes</h3>
          <p className="font-body text-sm text-espresso-muted">Baking Happiness Everyday</p>
        </div>
        
        <div className="flex gap-6">
          <a href="#" className="font-accent text-xs uppercase tracking-wider text-espresso-muted hover:text-tangerine transition-colors">
            Privacy
          </a>
          <a href="#" className="font-accent text-xs uppercase tracking-wider text-espresso-muted hover:text-tangerine transition-colors">
            Terms
          </a>
          <a href="#" className="font-accent text-xs uppercase tracking-wider text-espresso-muted hover:text-tangerine transition-colors">
            Contact
          </a>
        </div>
        
        <p className="font-body text-xs text-espresso-muted">
          © {new Date().getFullYear()} HarshusCakes. All rights reserved.
        </p>
      </div>
    </div>
  </footer>
)

// Main App Component
function App() {
  return (
    <div className="relative min-h-screen">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Floating Hearts */}
      {[...Array(8)].map((_, i) => (
        <FloatingHeart 
          key={i} 
          delay={i * 1.5} 
          left={`${5 + i * 12}%`} 
        />
      ))}
      
      {/* Scroll Progress */}
      <ScrollProgress />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main>
        <HeroSection />
        <SignatureSection />
        <FlavorMenuSection />
        <OccasionsSection />
        <SizesSection />
        <CustomizationSection />
        <HowToOrderSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  )
}

export default App
