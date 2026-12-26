import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin } from 'lucide-react'

const Education = () => {
  const educationHistory = [
    {
      degree: 'B.Tech – Computer Science and Engineering (Data Science)',
      institution: 'GITAM Deemed to be University',
      location: 'Bengaluru, India',
      period: '2023–2027',
      grade: 'CGPA: 7.35/10'
    },
    {
      degree: 'Pre-University Course (PCMB)',
      institution: 'Nandi PU College, Bellary',
      location: 'Bellary, India',
      period: '2021–2023',
      grade: '67.50%'
    },
    {
      degree: 'SSLC',
      institution: 'Vijaya Marie School, Siruguppa',
      location: 'Siruguppa, India',
      period: '2020–2021',
      grade: '85.12%'
    }
  ]

  return (
    <section id="education">
      <div className="container">
        <div className="section-title">
          <h2>Education</h2>
          <p>My academic foundation and qualifications.</p>
        </div>

        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
          {educationHistory.map((edu, index) => (
            <motion.div
              key={edu.institution}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card-small"
              style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'flex-start' }}
            >
              <div className="icon icon-size-6 text-primary" style={{ marginRight: '1.5rem', marginTop: '0.25rem' }}>
                <GraduationCap />
              </div>
              <div style={{ flex: 1 }}>
                <h3>{edu.degree}</h3>
                <p style={{ margin: 0, fontWeight: 600 }}>{edu.institution}</p>
                <div className="flex" style={{ fontSize: '0.875rem', color: 'var(--secondary)', gap: '1rem', marginTop: '0.5rem' }}>
                  <span className="flex items-center"><MapPin size={14} style={{ marginRight: '0.25rem' }} />{edu.location}</span>
                  <span className="flex items-center"><Calendar size={14} style={{ marginRight: '0.25rem' }} />{edu.period}</span>
                </div>
                <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', color: 'var(--primary)', fontWeight: 500 }}>{edu.grade}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Education