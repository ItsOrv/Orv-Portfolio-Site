              onClick={() => setSelected(post)}
            >
              <span className="text-neon-green">[{post.date}]</span> {post.title}
            </motion.div>
          ))}
        </div>
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-terminal-bg border border-terminal-fg p-8 rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto text-left"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold text-neon-green">{selected.title}</h3>
                <button onClick={() => setSelected(null)} className="text-terminal-fg hover:text-neon-green transition-colors"><X className="w-6 h-6" /></button>
              </div>
              <div className="text-terminal-fg text-sm mb-2">{selected.date}</div>
              <div className="prose prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: selected.content.replace(/\n/g, '<br/>') }} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default BlogSection 