
                    {/* Sidebar */}
                    <div className="space-y-6">
                      {/* Project Info */}
                      <div className="premium-card">
                        <h3 className="text-lg font-bold text-white mb-4">Project Info</h3>
                        <div className="space-y-3">
                          <div className="flex items-center gap-3">
                            <Calendar className="w-4 h-4 text-blue-400" />
                            <div>
                              <p className="text-slate-400 text-xs">Start Date</p>
                              <p className="text-white text-sm">{new Date(project.startDate).toLocaleDateString()}</p>
                            </div>
                          </div>
                          
                          {project.endDate && (
                            <div className="flex items-center gap-3">
                              <Calendar className="w-4 h-4 text-blue-400" />
                              <div>
                                <p className="text-slate-400 text-xs">End Date</p>
                                <p className="text-white text-sm">{new Date(project.endDate).toLocaleDateString()}</p>
                              </div>
                            </div>
                          )}
                          
                          <div className="flex items-center gap-3">
                            <Clock className="w-4 h-4 text-blue-400" />
                            <div>
                              <p className="text-slate-400 text-xs">Time Spent</p>
                              <p className="text-white text-sm">{project.timeSpent}</p>
                            </div>
                          </div>
                          
                          {project.team && (
                            <div className="flex items-center gap-3">
                              <Users className="w-4 h-4 text-blue-400" />
                              <div>
                                <p className="text-slate-400 text-xs">Team</p>
                                <p className="text-white text-sm">{project.team.length} member{project.team.length > 1 ? 's' : ''}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Tags */}
                      <div className="premium-card">
                        <h3 className="text-lg font-bold text-white mb-4">Tags</h3>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map((tag, index) => (
                            <span key={index} className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-full text-xs">
                              #{tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Client Info */}
                      {project.client && (
                        <div className="premium-card">
                          <h3 className="text-lg font-bold text-white mb-4">Client</h3>
                          <div className="space-y-1">
                            <p className="text-white font-medium text-sm">{project.client}</p>
                            {project.industry && (
                              <p className="text-slate-400 text-xs">{project.industry}</p>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

export default ProjectModal
