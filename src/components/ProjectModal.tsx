
                {/* Content */}
                <div className="p-8 overflow-y-auto max-h-[60vh]">
                  <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                      {/* Technologies */}
                      <div className="premium-card">
                        <h2 className="text-xl font-bold text-white mb-4">Technologies Used</h2>
                        <div className="flex flex-wrap gap-3">
                          {project.technologies.map((tech, index) => (
                            <span key={index} className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-lg font-medium">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Challenges & Solutions */}
                      <div className="premium-card">
                        <h2 className="text-xl font-bold text-white mb-4">Challenges & Solutions</h2>
                        <div className="space-y-4">
                          {project.challenges.map((challenge, index) => (
                            <div key={index} className="flex items-start gap-3">
                              <div className="flex-shrink-0 w-6 h-6 bg-red-500/20 rounded-full flex items-center justify-center">
                                <AlertCircle className="w-3 h-3 text-red-400" />
                              </div>
                              <div>
                                <h3 className="font-semibold text-white mb-1">Challenge {index + 1}</h3>
                                <p className="text-slate-300 mb-2 text-sm">{challenge}</p>
                                <div className="flex items-start gap-2">
                                  <CheckCircle className="w-3 h-3 text-green-400 mt-1 flex-shrink-0" />
                                  <p className="text-green-400 text-sm">{project.solutions[index]}</p>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Results */}
                      <div className="premium-card">
                        <h2 className="text-xl font-bold text-white mb-4">Results & Impact</h2>
                        <div className="grid md:grid-cols-2 gap-3">
                          {project.results.map((result, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-green-500/10 rounded-lg">
                              <Target className="w-4 h-4 text-green-400 flex-shrink-0" />
                              <p className="text-green-400 font-medium text-sm">{result}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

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
