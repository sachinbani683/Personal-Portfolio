import { motion } from "framer-motion"
import { Code, Database, Wrench } from "lucide-react"

const skills = [
  {
    title: "Programming",
    icon: <Code className="w-8 h-8 text-primary" />,
    items: ["Python", "JavaScript/TypeScript", "HTML/CSS", "C++"],
    gradient: "from-sky-400/25 to-blue-600/25",
    glow: "rgba(0,120,215,0.18)"
  },
  {
    title: "Data & AI",
    icon: <Database className="w-8 h-8 text-accent" />,
    items: ["Pandas", "NumPy", "Machine Learning", "Data Analysis"],
    gradient: "from-amber-400/25 to-orange-400/25",
    glow: "rgba(245,158,11,0.18)"
  },
  {
    title: "Tools & Frameworks",
    icon: <Wrench className="w-8 h-8 text-cyan-500" />,
    items: ["React", "Node.js", "Git/GitHub", "VS Code", "IoT"],
    gradient: "from-cyan-400/25 to-sky-400/25",
    glow: "rgba(0,200,255,0.18)"
  }
]

export function Skills() {
  return (
    <section id="skills" className="py-24 relative bg-secondary/30">
      <div className="container max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Arsenal</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Technologies and tools I use to bring ideas to life.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1 }}
              className="glass-card p-8 rounded-2xl relative overflow-hidden group"
            >
              <div className={`absolute top-0 right-0 w-36 h-36 bg-gradient-to-br ${skill.gradient} blur-3xl rounded-full opacity-60 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="bg-background/80 w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-sm border border-border/50 relative z-10">
                {skill.icon}
              </div>
              
              <h3 className="text-xl font-bold mb-4 relative z-10">{skill.title}</h3>
              
              <ul className="space-y-3 relative z-10">
                {skill.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary/80" />
                    <span className="text-foreground/80 font-medium">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
