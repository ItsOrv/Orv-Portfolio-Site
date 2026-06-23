            >
              <button
                onClick={() => setOpen(false)}
                className="absolute top-2 right-2 text-terminal-fg hover:text-neon-green"
                aria-label="Close Terminal"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="font-mono text-neon-green mb-2">Mini Terminal</div>
              <div className="h-40 overflow-y-auto text-terminal-fg text-sm mb-2 bg-black bg-opacity-60 rounded p-2">
                {lines.map((line, i) => (
                  <div key={i} className="whitespace-pre-line">{line}</div>
                ))}
              </div>
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <span className="text-neon-green font-mono">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  className="flex-1 bg-transparent border-none outline-none text-terminal-fg font-mono"
                  autoFocus
                  disabled={easterEgg}
                  autoComplete="off"
                  spellCheck={false}
                />
              </form>
              {/* Easter Egg Animation */}
              <AnimatePresence>
                {easterEgg && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1, rotate: [0, 5, -5, 0] }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ duration: 0.8, repeat: 2 }}
                    className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-80 rounded-lg z-10"
                  >
                    <div className="text-4xl text-red-500 font-bold mb-2 glitch-text" data-text="💀 sudo rm -rf / 💀">
                      💀 sudo rm -rf / 💀
                    </div>
                    <div className="text-neon-green font-mono text-lg mb-2">System destroyed! (not really)</div>
                    <button
                      onClick={() => { setEasterEgg(false); setLines(['Type `help` to see available commands.']) }}
                      className="px-4 py-2 bg-neon-green text-black rounded font-mono mt-2"
                    >
                      Reset Terminal
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  )
}

export default TerminalPlayground 