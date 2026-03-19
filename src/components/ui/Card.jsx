import { motion } from "framer-motion"
import { cn } from "../../utils/cn"

export function Card({ children, className, hover = true, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={hover ? { 
        y: -8, 
        boxShadow: "0 20px 40px rgba(0,0,0,0.1)" 
      } : {}}
      transition={{ duration: 0.3 }}
      className={cn(
        "bg-white rounded-2xl p-6 shadow-lg border border-gray-200/50 backdrop-blur-sm",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function GlassCard({ children, className, ...props }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      whileHover={{ 
        scale: 1.02,
        boxShadow: "0 25px 50px rgba(102, 126, 234, 0.15)" 
      }}
      transition={{ duration: 0.3 }}
      className={cn(
        "glass rounded-2xl p-6 border border-white/20 backdrop-blur-lg",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  )
}