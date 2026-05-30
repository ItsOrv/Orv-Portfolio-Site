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
