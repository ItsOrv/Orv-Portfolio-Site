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
