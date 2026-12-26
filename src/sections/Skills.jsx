import { motion } from 'framer-motion'
import { Code, BarChart3, Database, Brain, BarChart, GitBranch } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    { title: 'Programming', icon: <Code />, skills: ['Python', 'SQL'] },
    { title: 'Data Analytics', icon: <BarChart3 />, skills: ['Data Cleaning', 'Preprocessing', 'EDA', 'Data Validation', 'Statistical Analysis', 'Trend Analysis', 'Data Interpretation'] },
    { title: 'Python Libraries', icon: <Database />, skills: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn'] },
    { title: 'Machine Learning', icon: <Brain />, skills: ['Feature Engineering', 'Predictive Analytics', 'Model Training', 'Model Evaluation'] },
    { title: 'Visualization', icon: <BarChart />, skills: ['Matplotlib', 'Streamlit'] },
    { title: 'Tools & Platforms', icon: <GitBranch />, skills: ['MS Excel', 'Google Colab', 'VS Code', 'Git', 'GitHub'] }
  ]

  return (
    <section id="skills">
      <div className="container">
        <div className="section-title">
          <h2>Technical Skills</h2>
          <p>Proficient in tools and technologies that empower data-driven decisions.</p>
        </div>

        <div className="grid grid-cols-3">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card"
            >
              <div className="flex items-center" style={{ marginBottom: '1.5rem' }}>
                <div className="icon icon-size-8 text-primary" style={{ marginRight: '1rem' }}>
                  {category.icon}
                </div>
                <h3>{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2 max-w-full">
                {category.skills.map((skill) => (
                  <span key={skill} className="badge flex-shrink-0">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills