import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar, Briefcase } from 'lucide-react'

const About = () => {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-16"
        >
          <h2 className="text-4xl font-bold text-foreground">About Me</h2>

          <div className="max-w-4xl mx-auto">
            <p className="text-lg text-foreground/80 leading-relaxed mb-8">
              I am a Computer Science undergraduate specializing in Data Science, passionate about transforming raw data into meaningful insights and building practical technology-driven solutions.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed mb-8">
              I enjoy working with data, identifying patterns, solving analytical problems, and developing projects using Python, SQL, data analysis, and machine learning. I have hands-on experience with data preprocessing, data cleaning, exploratory data analysis, feature engineering, predictive modelling, and analytical application development.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed mb-12">
              Apart from academics and technical learning, I enjoy taking leadership responsibilities, organizing events, collaborating with teams, and exploring business ideas. I am continuously improving my technical and problem-solving abilities while looking for opportunities to contribute to real-world projects, learn from experienced professionals, and grow in the technology industry.
            </p>

            <div className="grid md:grid-cols-2 gap-8 text-left">
              <div className="bg-secondary/5 dark:bg-dark/50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                  <GraduationCap className="w-5 h-5 mr-2 text-primary" />
                  Education
                </h3>
                <div className="space-y-3 text-foreground/70">
                  <p className="font-medium">B.Tech CSE (Data Science)</p>
                  <p className="text-sm">GITAM Deemed to be University</p>
                  <p className="text-sm">2023 - 2027 | CGPA: 7.35/10</p>
                </div>
              </div>

              <div className="bg-secondary/5 dark:bg-dark/50 p-6 rounded-xl">
                <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center">
                  <Briefcase className="w-5 h-5 mr-2 text-primary" />
                  Professional Focus
                </h3>
                <div className="flex flex-wrap gap-2">
                  {['Data Analytics', 'Data Science', 'Python', 'SQL', 'Machine Learning', 'Data Visualization', 'Business Intelligence', 'AI Applications'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About