import { motion } from 'framer-motion'
import { Code, BarChart3, Database, Brain, BarChart, FileText, GitBranch } from 'lucide-react'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: <Code className="w-6 h-6" />,
      skills: ['Python', 'SQL']
    },
    {
      title: 'Data Analytics',
      icon: <BarChart3 className="w-6 h-6" />,
      skills: ['Data Cleaning', 'Data Preprocessing', 'Exploratory Data Analysis', 'Data Validation', 'Statistical Analysis', 'Trend Analysis', 'Data Interpretation']
    },
    {
      title: 'Python Libraries',
      icon: <Database className="w-6 h-6" />,
      skills: ['Pandas', 'NumPy', 'Matplotlib', 'Scikit-learn']
    },
    {
      title: 'Machine Learning',
      icon: <Brain className="w-6 h-6" />,
      skills: ['Feature Engineering', 'Predictive Analytics', 'Model Training', 'Model Evaluation']
    },
    {
      title: 'Data Visualization',
      icon: <BarChart className="w-6 h-6" />,
      skills: ['Matplotlib', 'Streamlit']
    },
    {
      title: 'Tools & Platforms',
      icon: <GitBranch className="w-6 h-6" />,
      skills: ['Microsoft Excel', 'Google Colab', 'VS Code', 'Git', 'GitHub']
    }
  ]

  return (
    <section id="skills" className="py-24 bg-secondary/5 dark:bg-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-16"
        >
          <h2 className="text-4xl font-bold text-foreground">Technical Skills</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, index) => (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-background rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-200"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-primary/10 text-primary rounded-lg">
                    {category.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1 text-sm bg-secondary/10 text-secondary rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills