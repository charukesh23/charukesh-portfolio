import { motion } from 'framer-motion'
import { ExternalLink, Code, Brain, Activity } from 'lucide-react'

const GitHubIcon = () => (
  <svg className="icon-size-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.627 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.208-6.086 8.208-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const Projects = () => {
  const projects = [
    {
      title: 'FinSight AI – Financial Intelligence Platform',
      description: 'A comprehensive financial analytics platform designed to extract meaningful patterns from market data and provide actionable intelligence.',
      technologies: ['Python', 'Pandas', 'Streamlit'],
      features: ['Anomaly detection', 'Risk assessment', 'Peer benchmarking', 'What-if analysis'],
      icon: <Activity />,
      github: '#',
      demo: '#'
    },
    {
      title: 'Endometriosis Risk Prediction',
      description: 'Predictive modeling system using machine learning to identify risk factors in healthcare datasets, improving early diagnosis potential.',
      technologies: ['Python', 'Pandas', 'Scikit-learn'],
      features: ['Dataset preprocessing', 'EDA', 'Feature engineering', 'Model evaluation'],
      icon: <Brain />,
      github: '#',
      demo: '#'
    },
    {
      title: 'AI-Based Soil Health & Crop Recommendation',
      description: 'Smart agriculture system that analyzes soil parameters to recommend optimal crops, maximizing yield and sustainability.',
      technologies: ['Python', 'Scikit-learn'],
      features: ['Soil parameter analysis', 'Data preprocessing', 'Crop recommendation'],
      icon: <Code />,
      github: '#',
      demo: '#'
    }
  ]

  return (
    <section id="projects">
      <div className="container">
        <div className="section-title">
          <h2>Featured Projects</h2>
          <p>Showcasing my work in financial intelligence, healthcare AI, and smart agriculture.</p>
        </div>

        <div className="grid grid-cols-3">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="card flex flex-col"
            >
              <div className="flex items-center" style={{ marginBottom: '1.5rem' }}>
                <div className="icon icon-size-8 text-primary" style={{ marginRight: '1rem' }}>
                  {project.icon}
                </div>
                <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{project.title}</h3>
              </div>

              <p className="text-secondary" style={{ fontSize: '0.9rem', flexGrow: 1 }}>
                {project.description}
              </p>

              <div style={{ marginBottom: '1.25rem' }}>
                <h4 style={{ fontSize: '0.875rem', marginBottom: '0.5rem', color: 'var(--foreground)' }}>Key Features</h4>
                <div className="flex flex-wrap">
                  {project.features.map(f => <span key={f} style={{ fontSize: '0.75rem', color: 'var(--secondary)', marginRight: '0.75rem' }}>• {f}</span>)}
                </div>
              </div>

              <div className="flex flex-wrap" style={{ marginBottom: '1.5rem' }}>
                {project.technologies.map(t => <span key={t} className="badge" style={{ margin: '0.2rem' }}>{t}</span>)}
              </div>

              <div className="flex gap-4">
                <a href={project.github} className="btn btn-outline" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', flex: 1 }}>
                  <GitHubIcon />
                  <span style={{ marginLeft: '0.5rem' }}>Code</span>
                </a>
                <a href={project.demo} className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem', flex: 1 }}>
                  <ExternalLink size={16} />
                  <span style={{ marginLeft: '0.5rem' }}>Demo</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects