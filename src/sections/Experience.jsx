import { motion } from 'framer-motion'
import { Briefcase, Calendar, MapPin, CheckCircle2 } from 'lucide-react'

const Experience = () => {
  const responsibilities = [
    'Worked with structured healthcare datasets for an endometriosis risk prediction project',
    'Performed data cleaning, preprocessing, and exploratory data analysis',
    'Identified patterns and understood important dataset characteristics',
    'Applied feature engineering techniques to prepare variables for predictive modelling',
    'Assisted in training and evaluating machine learning models',
    'Used Python libraries to process, analyze, and organize datasets'
  ]

  return (
    <section id="experience">
      <div className="container">
        <div className="section-title">
          <h2>Professional Experience</h2>
          <p>My journey in the industry and the impact I've made during my internships.</p>
        </div>

        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="card"
          >
            <div className="flex justify-between items-start" style={{ marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.75rem', marginBottom: '0.25rem' }}>Data Analyst Intern</h3>
                <h4 className="text-primary" style={{ fontSize: '1.125rem', fontWeight: 500 }}>VLSI Technology</h4>
              </div>
              <div className="flex flex-col items-end text-secondary" style={{ fontSize: '0.875rem' }}>
                <div className="flex items-center">
                  <Calendar size={14} style={{ marginRight: '0.5rem' }} />
                  May 2026 – June 2026
                </div>
                <div className="flex items-center">
                  <MapPin size={14} style={{ marginRight: '0.5rem' }} />
                  Bengaluru, India
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2" style={{ gap: '1.5rem' }}>
              {responsibilities.map((item, index) => (
                <div key={index} className="flex items-start">
                  <CheckCircle2 className="text-primary" size={18} style={{ marginRight: '0.75rem', marginTop: '0.25rem', flexShrink: 0 }} />
                  <p style={{ margin: 0, fontSize: '0.95rem' }}>{item}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Experience