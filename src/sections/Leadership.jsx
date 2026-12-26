import { motion } from 'framer-motion'
import { Trophy, Calendar, Users, Award } from 'lucide-react'

const Leadership = () => {
  return (
    <section id="leadership" className="py-24 bg-secondary/5 dark:bg-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center space-y-16"
        >
          <h2 className="text-4xl font-bold text-foreground">Leadership & Achievements</h2>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-background rounded-xl p-8 shadow-lg mb-12"
            >
              <h3 className="text-2xl font-semibold text-foreground mb-6 flex items-center">
                <Award className="w-6 h-6 mr-3 text-primary" />
                Leadership Experience
              </h3>

              <div className="grid md:grid-cols-1 gap-8">
                <div>
                  <h4 className="text-xl font-semibold text-foreground mb-2 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-purple-500" />
                    President – E-Sports SIG, GITAM
                  </h4>
                  <ul className="space-y-2 text-foreground/70 ml-7">
                    <li>• Led student activities and coordinated esports events</li>
                    <li>• Organized student participation and team collaborations</li>
                    <li>• Contributed to event planning and execution</li>
                  </ul>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-foreground mb-2 flex items-center">
                    <Users className="w-5 h-5 mr-2 text-green-500" />
                    President – Throwball SIG, GITAM
                  </h4>
                  <ul className="space-y-2 text-foreground/70 ml-7">
                    <li>• Organized sporting activities</li>
                    <li>• Coordinated the Super7 Throwball League</li>
                    <li>• Managed student participation and event activities</li>
                  </ul>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-primary to-purple-600 rounded-xl p-8 shadow-lg text-white"
            >
              <h3 className="text-2xl font-semibold mb-6 flex items-center">
                <Trophy className="w-6 h-6 mr-3" />
                Achievements
              </h3>
              <div className="grid md:grid-cols-1 gap-4">
                <div className="flex items-center p-4 bg-white/10 rounded-lg">
                  <Award className="w-8 h-8 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Best E-Sports Collaboration Award at GITAM Bengaluru</p>
                  </div>
                </div>
                <div className="flex items-center p-4 bg-white/10 rounded-lg">
                  <Calendar className="w-8 h-8 mr-3 flex-shrink-0" />
                  <div>
                    <p className="font-semibold">Organized and coordinated the Super7 Throwball League</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Leadership