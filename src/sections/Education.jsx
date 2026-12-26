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
    <section id="education" className="py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-16"
        >
          <h2 className="text-4xl font-bold text-foreground">Education</h2>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-12">
              {educationHistory.map((education, index) => (
                <motion.div
                  key={education.institution}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mt-1.5">
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                        <GraduationCap size={20} />
                      </div>
                      {index < educationHistory.length - 1 && (
                        <div className="absolute top-10 left-5 w-px h-full bg-secondary/20"></div>
                      )}
                    </div>

                    <div className="ml-6 flex-1">
                      <h3 className="text-xl font-semibold text-foreground">{education.degree}</h3>
                      <p className="text-lg text-secondary mt-1">{education.institution}</p>
                      <div className="flex items-center space-x-4 text-foreground/60 mt-2">
                        <span className="flex items-center">
                          <MapPin size={14} className="mr-1" />
                          {education.location}
                        </span>
                        <span className="flex items-center">
                          <Calendar size={14} className="mr-1" />
                          {education.period}
                        </span>
                      </div>
                      <p className="mt-2 text-foreground/70">{education.grade}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education