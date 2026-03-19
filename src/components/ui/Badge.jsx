import { motion } from "framer-motion"
import { cn } from "../../utils/cn"

const badgeVariants = {
  primary: "bg-gradient-primary text-white",
  secondary: "bg-gradient-secondary text-white",
  success: "bg-gradient-success text-white",
  outline: "border border-primary-500 text-primary-500 bg-white/80",
  glass: "glass text-dark-900"
}

export function Badge({ children, variant = "primary", className, ...props }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold",
        badgeVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.span>
  )
}