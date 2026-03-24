import { motion } from "framer-motion"
import { Briefcase, GraduationCap, Cpu } from "lucide-react"

const timeline = [
  {
    title: "AI & Data Analysis Explorer",
    date: "Present",
    description: "Exploring machine learning concepts and analyzing datasets using Python and Pandas. Applying theoretical knowledge to practical datasets.",
    icon: <Cpu className="w-5 h-5 text-white" />,
    color: "bg-amber-500",
    shadow: "shadow-amber-400/40"
  },
  {
    title: "Hands-on Project Development",
    date: "2023 - Present",
    description: "Built hardware and software projects independently, including IoT smart charging systems and social matching applications.",
    icon: <Briefcase className="w-5 h-5 text-white" />,
    color: "bg-sky-500",
    shadow: "shadow-sky-400/40"
  },
  {
    title: "Self-Learning Journey",
    date: "2021 - 2023",
    description: "Dedicated focus on mastering Full Stack technologies, Python programming, and foundational computer science concepts.",
    icon: <GraduationCap className="w-5 h-5 text-white" />,
    color: "bg-cyan-500",
    shadow: "shadow-cyan-400/40"
  }
]

export function Experience() {
  return (
    <section id="experience" className="py-24 relative bg-secondary/30">
      <div className="container max-w-4xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Journey & Experience</h2>
          <p className="text-muted-foreground text-lg">My path of continuous learning and building.</p>
        </motion.div>

        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-400 via-cyan-400 to-amber-400 -translate-x-1/2 opacity-40" />

          {timeline.map((item, index) => {
            const isEven = index % 2 === 0
            
            return (
              <div key={index} className="relative mb-12 md:mb-24 last:mb-0">
                <div className={`flex flex-col md:flex-row items-start ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-1.5 z-10">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      className={`w-10 h-10 rounded-full ${item.color} shadow-lg ${item.shadow} flex items-center justify-center border-4 border-background`}
                    >
                      {item.icon}
                    </motion.div>
                  </div>

                  {/* Content Box */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className={`ml-12 md:ml-0 md:w-1/2 ${isEven ? 'md:pl-16' : 'md:pr-16'}`}
                  >
                    <div className="glass-card p-6 rounded-2xl relative">
                      <div className={`hidden md:block absolute top-6 w-4 h-4 bg-background border border-border/50 rotate-45 ${isEven ? '-left-2 border-r-0 border-t-0' : '-right-2 border-l-0 border-b-0'}`} />
                      
                      <span className="text-sm font-mono text-primary font-bold mb-2 block">{item.date}</span>
                      <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </motion.div>
                  
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
