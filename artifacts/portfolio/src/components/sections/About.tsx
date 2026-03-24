import { motion } from "framer-motion"
import { Code2 } from "lucide-react"

export function About() {
  const codeString = `class Developer:
  def __init__(self):
      self.name = "Sachin Bani"
      self.role = "Full Stack & AI Enthusiast"
      self.skills = ["Python", "React", "AI/ML"]
      
  def build_solutions(self):
      return "Innovative & efficient systems"
      
sachin = Developer()
print(sachin.build_solutions())`

  return (
    <section id="about" className="py-24 relative">
      <div className="container max-w-7xl mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="flex items-center gap-4 mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold">About Me</h2>
          <div className="h-px bg-border flex-1 max-w-xs" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I am a passionate <span className="text-foreground font-medium">Full Stack Developer</span> and <span className="text-foreground font-medium">AI enthusiast</span> with strong skills in Python, Pandas, and modern web technologies. 
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I enjoy bridging the gap between complex data and intuitive user interfaces. My journey involves building intelligent systems, analyzing datasets to extract actionable insights, and creating efficient, scalable web applications.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring the latest advancements in Machine Learning or contributing to open-source IoT projects.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="glass-card rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center px-4 py-3 bg-secondary/50 border-b border-border/50">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 text-center text-xs font-mono text-muted-foreground flex items-center justify-center gap-2">
                <Code2 className="w-3 h-3" /> developer.py
              </div>
            </div>
            <div className="p-6 overflow-x-auto bg-[#0d1117] dark:bg-transparent">
              <pre className="text-sm font-mono leading-loose">
                <code className="text-blue-400">class <span className="text-yellow-300">Developer</span>:</code><br/>
                <code className="text-foreground">  def <span className="text-blue-300">__init__</span>(self):</code><br/>
                <code className="text-foreground">      self.name = <span className="text-green-400">"Sachin Bani"</span></code><br/>
                <code className="text-foreground">      self.role = <span className="text-green-400">"Full Stack & AI Enthusiast"</span></code><br/>
                <code className="text-foreground">      self.skills = [<span className="text-green-400">"Python"</span>, <span className="text-green-400">"React"</span>, <span className="text-green-400">"AI/ML"</span>]</code><br/>
                <br/>
                <code className="text-foreground">  def <span className="text-blue-300">build_solutions</span>(self):</code><br/>
                <code className="text-foreground">      return <span className="text-green-400">"Innovative & efficient systems"</span></code><br/>
                <br/>
                <code className="text-foreground">sachin = Developer()</code><br/>
                <code className="text-blue-400">print<span className="text-foreground">(sachin.build_solutions())</span></code>
              </pre>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
