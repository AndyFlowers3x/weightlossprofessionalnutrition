import { motion } from "framer-motion"
import { cn } from "../../utils/cn"

const buttonVariants = {
  primary: "bg-gradient-primary text-white shadow-lg hover:shadow-xl hover:shadow-primary-500/25",
  secondary: "glass text-dark-900 hover:bg-white/20",
  outline: "border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-white",
  ghost: "text-dark-700 hover:bg-gray-200/50"
}

const sizeVariants = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
  xl: "px-10 py-5 text-xl"
}

export function Button({ 
  children, 
  variant = "primary", 
  size = "md", 
  className, 
  disabled,
  ...props 
}) {
  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        buttonVariants[variant],
        sizeVariants[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  )
}