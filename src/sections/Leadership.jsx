import { motion } from 'framer-motion'
import { Trophy, Users, Award, Star } from 'lucide-react'

const Leadership = () => {
  const leadershipRoles = [
    {
      title: 'President – E-Sports SIG, GITAM',
      icon: <Users />,
      responsibilities: [
        'Led student activities and coordinated esports events',
        'Organized student participation and team collaborations',
        'Contributed to event planning and execution'
      ]
    },
    {
      title: 'President – Throwball SIG, GITAM',
      icon: <Users />,
      responsibilities: [
        'Organized sporting activities',
        'Coordinated the Super7 Throwball League',
        'Managed student participation and event activities'
      ]
    }
  ]

  const achievements = [
    {
      title: 'Best E-Sports Collaboration Award',
      organization: 'GITAM Bengaluru',
      icon: <Award />
    },
    {
      title: 'Organized & Coordinated Super7 Throwball League',
      organization: 'GITAM Bengaluru',
      icon: <Star />
    }
  ]

  return (
    <section id="leadership">
      <div className="container">
        <div className="section-title">
          <h2>Leadership & Achievements</h2>
          <p>Highlighting my experience in leadership roles and notable recognition.</p>
        </div>

        <div className="grid grid-cols-2" style={{ gap: '2rem' }}>
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="flex items-center" style={{ marginBottom: '1.5rem' }}>
              <Users className="text-primary" style={{ marginRight: '0.75rem' }} />
              Leadership Experience
            </h3>
            {leadershipRoles.map((role, index) => (
              <div key={index} className="card-small" style={{ marginBottom: '1rem' }}>
                <h4 style={{ fontSize: '1.1rem', marginBottom: '0.75rem', color: 'var(--primary)' }}>{role.title}</h4>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {role.responsibilities.map((resp, i) => (
                    <li key={i} style={{ fontSize: '0.9rem', color: 'var(--secondary)', marginBottom: '0.4rem', display: 'flex', alignItems: 'flex-start' }}>
                      <span style={{ color: 'var(--primary)', marginRight: '0.5rem' }}>•</span>
                      {resp}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="flex items-center" style={{ marginBottom: '1.5rem' }}>
              <Trophy className="text-primary" style={{ marginRight: '0.75rem' }} />
              Key Achievements
            </h3>
            {achievements.map((achievement, index) => (
              <div key={index} className="card-small" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center' }}>
                <div className="icon icon-size-6 text-primary" style={{ marginRight: '1rem', flexShrink: 0 }}>
                  {achievement.icon}
                </div>
                <div>
                  <h4 style={{ fontSize: '1rem', marginBottom: '0.2rem' }}>{achievement.title}</h4>
                  <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--secondary)' }}>{achievement.organization}</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Leadership