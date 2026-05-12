                ))}
              </div>
            </motion.div>

            {/* Results */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="premium-card"
            >
              <h2 className="text-2xl font-bold text-white mb-6">Results & Impact</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {project.results.map((result, index) => (
                  <div key={index} className="flex items-center gap-3 p-4 bg-green-500/10 rounded-lg">
                    <Target className="w-5 h-5 text-green-400 flex-shrink-0" />
                    <p className="text-green-400 font-medium">{result}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Project Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="premium-card"
            >
              <h3 className="text-xl font-bold text-white mb-4">Project Info</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-slate-400 text-sm">Start Date</p>
                    <p className="text-white">{new Date(project.startDate).toLocaleDateString()}</p>
                  </div>
                </div>
                
                {project.endDate && (
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-slate-400 text-sm">End Date</p>
                      <p className="text-white">{new Date(project.endDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}
                
                <div className="flex items-center gap-3">
                  <Clock className="w-5 h-5 text-blue-400" />
                  <div>
                    <p className="text-slate-400 text-sm">Time Spent</p>
                    <p className="text-white">{project.timeSpent}</p>
                  </div>
                </div>
                
                {project.team && (
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-blue-400" />
                    <div>
                      <p className="text-slate-400 text-sm">Team</p>
                      <p className="text-white">{project.team.length} member{project.team.length > 1 ? 's' : ''}</p>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Tags */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="premium-card"
            >
              <h3 className="text-xl font-bold text-white mb-4">Tags</h3>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag, index) => (
                  <span key={index} className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-sm">
                    #{tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Client Info */}
            {project.client && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="premium-card"
              >
                <h3 className="text-xl font-bold text-white mb-4">Client</h3>
                <div className="space-y-2">
                  <p className="text-white font-medium">{project.client}</p>
                  {project.industry && (
                    <p className="text-slate-400 text-sm">{project.industry}</p>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProjectDetail
