import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowRight, Terminal } from "lucide-react"

export function Hero() {
  const scrollToContact = () => {
    document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })
  }
  
  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background with parallax image & gradient orbs */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-background/80 dark:bg-background/90 z-10 backdrop-blur-sm" />
        <img 
          src={`${import.meta.env.BASE_URL}images/hero-bg.png`} 
          alt="Hero background" 
          className="w-full h-full object-cover object-center opacity-50 dark:opacity-30 mix-blend-overlay"
        />
        
        {/* Animated Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[420px] h-[420px] blob rounded-full z-0" style={{backgroundColor: 'rgba(124,58,237,0.35)'}} />
        <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] blob animation-delay-2000 rounded-full z-0" style={{backgroundColor: 'rgba(16,185,129,0.25)'}} />
        <div className="absolute -bottom-32 left-1/3 w-[560px] h-[560px] blob animation-delay-4000 rounded-full z-0" style={{backgroundColor: 'rgba(59,130,246,0.2)'}} />
      </div>

      <div className="container max-w-7xl mx-auto px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass mb-6 text-sm font-medium text-primary"
          >
            <Terminal className="w-4 h-4" />
            <span>Hello World</span>
          </motion.div>
          
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold leading-tight mb-6">
            Hi, I'm <br/>
            <span className="text-black dark:text-black">Sachin Bani</span>
          </h1>
          
          <h2 className="text-2xl md:text-3xl font-medium text-foreground/80 mb-4">
            Full Stack Developer | AI Enthusiast
          </h2>
          
          <p className="text-lg text-muted-foreground max-w-xl mb-10 leading-relaxed">
            Building smart solutions with code and AI. Passionate about crafting beautiful, scalable web applications and exploring the frontiers of artificial intelligence.
          </p>
          
          <div className="flex flex-wrap gap-4">
            <Button size="lg" variant="gradient" onClick={scrollToContact} className="group">
              Hire Me
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" onClick={scrollToProjects}>
              View Projects
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative hidden lg:block"
        >
          <div className="relative w-full aspect-square max-w-[500px] mx-auto">
            <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary/20 to-accent/20 animate-pulse blur-3xl" />
            <img 
              src={`${import.meta.env.BASE_URL}images/avatar.png`} 
              alt="Sachin Bani 3D Avatar" 
              className="relative z-10 w-full h-full object-contain drop-shadow-2xl hover:-translate-y-4 transition-transform duration-500"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
