import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin } from 'lucide-react'

const Experience = () => {
  return (
    <section id="experience" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-16"
        >
          <h2 className="text-4xl font-bold text-foreground">Professional Experience</h2>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-secondary/5 dark:bg-dark/50 rounded-xl p-8 shadow-lg"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                <h3 className="text-2xl font-semibold text-foreground">Data Analyst Intern</h3>
                <div className="flex items-center space-x-4 text-foreground/60">
                  <span className="flex items-center">
                    <Calendar size={16} className="mr-1" />
                    May 2026 – June 2026
                  </span>
                  <span className="flex items-center">
                    <MapPin size={16} className="mr-1" />
                    Bengaluru, India
                  </span>
                </div>
              </div>

              <p className="text-primary font-medium mb-4">VLSI Technology</p>

              <ul className="space-y-3 text-foreground/80">
                <li className="flex items-start">
                  <Briefcase className="w-5 h-5 mr-3 mt-0.5 text-primary flex-shrink-0" />
                  <span>Worked with structured healthcare datasets for an endometriosis risk prediction project</span>
                </li>
                <li className="flex items-start">
                  <Briefcase className="w-5 h-5 mr-3 mt-0.5 text-primary flex-shrink-0" />
                  <span>Performed data cleaning, preprocessing, and exploratory data analysis on healthcare records</span>
                </li>
                <li className="flex items-start">
                  <Briefcase className="w-5 h-5 mr-3 mt-0.5 text-primary flex-shrink-0" />
                  <span>Identified patterns and understood important dataset characteristics for predictive modeling</span>
                </li>
                <li className="flex items-start">
                  <Briefcase className="w-5 h-5 mr-3 mt-0.5 text-primary flex-shrink-0" />
                  <span>Applied feature engineering techniques to prepare variables for machine learning models</span>
                </li>
                <li className="flex items-start">
                  <Briefcase className="w-5 h-5 mr-3 mt-0.5 text-primary flex-shrink-0" />
                  <span>Assisted in training and evaluating machine learning models for risk prediction</span>
                </li>
                <li className="flex items-start">
                  <Briefcase className="w-5 h-5 mr-3 mt-0.5 text-primary flex-shrink-0" />
                  <span>Used Python libraries (Pandas, Scikit-learn) to process, analyze, and organize large datasets</span>
                </li>
              </ul>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience