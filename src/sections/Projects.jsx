import { motion } from 'framer-motion'
import { ExternalLink, Code, Brain, Activity } from 'lucide-react'

const GitHubIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.627 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.208-6.086 8.208-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const Projects = () => {
  const projects = [
    {
      title: 'FinSight AI - Financial Intelligence Platform',
      description: 'Developed a financial analytics platform designed to analyze financial metrics and generate meaningful data-driven insights.',
      features: [
        'Financial data analysis',
        'Anomaly detection to identify unusual financial patterns',
        'Risk assessment',
        'Peer benchmarking',
        'Comparative financial analysis',
        'What-if analysis',
        'Scenario evaluation'
      ],
      technologies: ['Python', 'Pandas', 'Streamlit'],
      icon: <Activity className="w-8 h-8" />,
      githubLink: '#',
      demoLink: '#',
      color: 'text-primary'
    },
    {
      title: 'Endometriosis Risk Prediction Using Machine Learning',
      description: 'Developed a machine learning-based project focused on endometriosis risk prediction using healthcare datasets.',
      features: [
        'Worked with the GLENDA dataset',
        'Performed data preprocessing and exploratory data analysis',
        'Applied feature engineering techniques',
        'Prepared structured data for predictive modelling',
        'Developed and evaluated machine learning models'
      ],
      technologies: ['Python', 'Pandas', 'Scikit-learn', 'Machine Learning'],
      icon: <Brain className="w-8 h-8" />,
      githubLink: '#',
      demoLink: '#',
      color: 'text-purple-500'
    },
    {
      title: 'AI-Based Soil Health and Crop Recommendation System',
      description: 'Developed an AI-based approach to analyze soil parameters and recommend suitable crops.',
      features: [
        'Analyzed soil-related parameters',
        'Applied data preprocessing techniques',
        'Used machine learning to develop a crop recommendation approach'
      ],
      technologies: ['Python', 'Scikit-learn', 'Machine Learning'],
      icon: <Code className="w-8 h-8" />,
      githubLink: '#',
      demoLink: '#',
      color: 'text-green-500'
    }
  ]

  return (
    <section id="projects" className="py-24 bg-secondary/5 dark:bg-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-16"
        >
          <h2 className="text-4xl font-bold text-foreground">Featured Projects</h2>

          <div className="grid lg:grid-cols-1 gap-12">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-background rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-200"
              >
                <div className="md:flex">
                  <div className="md:w-1/3 bg-gradient-to-br from-dark to-dark/50 p-8 flex items-center justify-center">
                    <div className="p-6 bg-primary/10 rounded-full">
                      {project.icon}
                    </div>
                  </div>

                  <div className="p-8 md:w-2/3">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-2xl font-bold text-foreground">{project.title}</h3>
                      <div className={`p-2 rounded-lg ${project.color} bg-opacity-10`}>
                        {project.icon}
                      </div>
                    </div>

                    <p className="text-foreground/70 mb-6">{project.description}</p>

                    <div className="mb-6">
                      <h4 className="text-sm font-semibold text-foreground mb-2">Key Features:</h4>
                      <ul className="grid md:grid-cols-2 gap-2 text-foreground/70 text-sm">
                        {project.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <span className="mr-2">•</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 text-xs bg-secondary/10 text-secondary rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex space-x-4">
                        <a
                          href={project.githubLink}
                          className="p-2 rounded-full hover:bg-secondary/10 transition-colors duration-200"
                          aria-label="GitHub"
                        >
                          <GitHubIcon />
                        </a>
                        <a
                          href={project.demoLink}
                          className="p-2 rounded-full hover:bg-secondary/10 transition-colors duration-200"
                          aria-label="Live Demo"
                        >
                          <ExternalLink className="w-5 h-5 text-foreground" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects