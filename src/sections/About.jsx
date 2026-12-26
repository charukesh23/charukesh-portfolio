import { motion } from 'framer-motion'
import { GraduationCap, Briefcase } from 'lucide-react'

const About = () => {
  return (
    <section id="about">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="section-title"
        >
          <h2>About Me</h2>
          <p>Computer Science undergraduate specializing in Data Science with a passion for insights.</p>
        </motion.div>

        <div className="grid grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-primary">Professional Journey</h3>
            <p>
              I am a Computer Science undergraduate specializing in Data Science, passionate about transforming raw data into meaningful insights and building practical technology-driven solutions.
            </p>
            <p>
              I enjoy working with data, identifying patterns, solving analytical problems, and developing projects using Python, SQL, data analysis, and machine learning.
            </p>
            <p>
              I have hands-on experience with data preprocessing, data cleaning, exploratory data analysis, feature engineering, predictive modelling, and analytical application development.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex flex-col gap-6"
          >
            <div className="card-small">
              <h3 className="flex items-center">
                <GraduationCap className="text-primary" style={{ marginRight: '0.75rem' }} />
                Education
              </h3>
              <p style={{ margin: 0, fontWeight: 600 }}>B.Tech CSE (Data Science)</p>
              <p style={{ margin: 0, color: 'var(--secondary)' }}>GITAM Deemed to be University</p>
              <p style={{ margin: 0, fontSize: '0.875rem' }}>2023 - 2027 | CGPA: 7.35/10</p>
            </div>

            <div className="card-small">
              <h3 className="flex items-center">
                <Briefcase className="text-primary" style={{ marginRight: '0.75rem' }} />
                Core Interests
              </h3>
              <div className="flex flex-wrap gap-2 max-w-full">
                {['Data Analytics', 'Data Science', 'Python', 'SQL', 'Machine Learning', 'Data Visualization', 'Business Intelligence', 'AI Applications'].map((skill) => (
                  <span key={skill} className="badge flex-shrink-0">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About