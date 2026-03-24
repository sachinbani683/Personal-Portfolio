import { motion } from "framer-motion"
import { Zap, BatteryCharging, Users, ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "Solar Inverter with Voltage Measurement",
    description: "An IoT-based monitoring system capable of measuring voltage output from solar panels and converting it for household use while tracking efficiency.",
    tags: ["IoT", "Hardware", "C++", "Sensors"],
    icon: <Zap className="w-12 h-12 text-yellow-500" />,
    bgClass: "bg-yellow-500/10"
  },
  {
    title: "IoT Wireless EV Charging Station",
    description: "A smart wireless charging prototype for electric vehicles with real-time status monitoring, automated billing concepts, and remote management.",
    tags: ["Python", "IoT", "Microcontrollers", "Web Interface"],
    icon: <BatteryCharging className="w-12 h-12 text-green-500" />,
    bgClass: "bg-green-500/10"
  },
  {
    title: "Hostel Roommate Finder App",
    description: "A social matching platform designed for students to find compatible roommates based on lifestyle habits, study schedules, and preferences.",
    tags: ["React", "Node.js", "MongoDB", "Algorithm"],
    icon: <Users className="w-12 h-12 text-blue-500" />,
    bgClass: "bg-blue-500/10"
  }
]

export function Projects() {
  return (
    <section id="projects" className="py-24 relative">
      <div className="container max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex items-center gap-4 mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.15 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col group"
            >
              <div className={`h-48 ${project.bgClass} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background/90" />
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="relative z-10 drop-shadow-xl"
                >
                  {project.icon}
                </motion.div>
              </div>
              
              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground mb-6 flex-1">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-2.5 py-1 rounded-md bg-secondary text-xs font-mono font-medium text-foreground/70">
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center gap-4 mt-auto pt-4 border-t border-border/50">
                  <a href="#" className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-2 text-sm font-medium">
                    <Github className="w-4 h-4" /> Code
                  </a>
                  <a href="#" className="text-muted-foreground hover:text-primary transition-colors flex items-center gap-2 text-sm font-medium">
                    <ExternalLink className="w-4 h-4" /> Live Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
