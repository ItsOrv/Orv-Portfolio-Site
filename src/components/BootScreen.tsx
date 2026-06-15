                >
                  {line}
                  {index === currentLine && (
                    <motion.span
                      animate={{ opacity: [1, 0, 1] }}
                      transition={{ duration: 0.8, repeat: Infinity }}
                      className="ml-1"
                    >
                      █
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="boot-complete"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{ 
                  textShadow: [
                    '0 0 10px #00ff00',
                    '0 0 20px #00ff00',
                    '0 0 10px #00ff00'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="text-4xl md:text-6xl font-bold text-neon-green mb-4"
              >
                orv.dev
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="text-terminal-fg text-lg"
              >
                System ready. Welcome to the terminal.
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

export default BootScreen 