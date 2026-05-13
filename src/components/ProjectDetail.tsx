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
