import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

interface ToastProps {
  message: string | null
  onDismiss: () => void
}

export function Toast({ message, onDismiss }: ToastProps) {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(onDismiss, 4000)
    return () => clearTimeout(t)
  }, [message, onDismiss])

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          className="fixed top-4 left-4 right-4 z-[60] max-w-[480px] mx-auto md:left-auto md:right-6 md:max-w-sm"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
        >
          <div className="rounded-xl bg-danger/95 text-white px-4 py-3 text-sm font-body shadow-lg border border-danger/30">
            {message}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
