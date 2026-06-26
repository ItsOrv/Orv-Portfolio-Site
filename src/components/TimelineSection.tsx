
        {/* Timeline Items */}
        <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative"
            >
              {/* Timeline Dot */}
              <motion.div
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.5 }}
                className="absolute top-1/2 left-1/2 w-4 h-4 bg-neon-green rounded-full transform -translate-x-1/2 -translate-y-1/2 z-10"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Infinity, delay: index * 0.2 }}
                  className="w-full h-full bg-neon-green rounded-full opacity-50"
                />
              </motion.div>

              {/* Content Card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 + 0.3 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-black bg-opacity-80 border border-terminal-fg p-6 rounded-lg mt-8 hover:border-neon-green transition-all"
              >
                <div className="flex justify-between items-start mb-3">
                  <span className="text-2xl font-bold text-neon-green">{item.year}</span>
                  <span className="text-xs px-2 py-1 bg-neon-green bg-opacity-20 text-neon-green rounded">
                    {item.category}
                  </span>
                </div>
                
                <h3 className="text-lg font-bold text-terminal-fg mb-2">
                  {item.title}
                </h3>
                
                <p className="text-terminal-fg text-sm leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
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