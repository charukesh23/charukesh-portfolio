import { Computer, Database, Brain, BarChart3 } from 'lucide-react'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center pt-16 pb-24 bg-gradient-to-br from-background via-secondary/5 to-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center space-y-8"
        >
          <div className="space-y-4">
            <motion.h1
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground"
            >
              A. Charukesh
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-2xl md:text-3xl text-secondary font-medium"
            >
              Aspiring Data Analyst | Data Science Enthusiast
            </motion.p>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg text-foreground/70 max-w-3xl mx-auto"
          >
            Computer Science undergraduate specializing in Data Science, passionate about transforming raw data into actionable insights through Python, SQL, and machine learning.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row justify-center items-center gap-4"
          >
            <a
              href="#projects"
              className="px-8 py-3 bg-primary text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              View My Projects
            </a>
            <a
              href="/resume.pdf"
              download="charukesh-resume.pdf"
              className="px-8 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/10 transition-all duration-200"
            >
              Download Resume
            </a>
            <a
              href="#contact"
              className="px-8 py-3 bg-secondary text-white rounded-full font-semibold shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              Contact Me
            </a>
          </motion.div>

          <div className="flex justify-center space-x-12 pt-8 text-foreground/60">
            <div className="text-center">
              <Brain className="w-8 h-8 mx-auto mb-1" />
              <span className="text-sm">Machine Learning</span>
            </div>
            <div className="text-center">
              <Database className="w-8 h-8 mx-auto mb-1" />
              <span className="text-sm">Data Analytics</span>
            </div>
            <div className="text-center">
              <BarChart3 className="w-8 h-8 mx-auto mb-1" />
              <span className="text-sm">Data Visualization</span>
            </div>
            <div className="text-center">
              <Computer className="w-8 h-8 mx-auto mb-1" />
              <span className="text-sm">Python Development</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero