            </motion.div>
          ))}
        </div>
      </div>

      {/* Terminal Command */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.5 }}
        className="mt-16 text-center"
      >
        <div className="bg-black bg-opacity-80 border border-terminal-fg p-4 rounded-lg inline-block">
          <p className="text-terminal-fg font-mono">
            $ cat timeline.log | tail -n 6
          </p>
          <p className="text-neon-green font-mono mt-2">
            &gt; Timeline loaded: 6 milestones found
          </p>
        </div>
      </motion.div>
    </div>
  )
}

export default TimelineSection 