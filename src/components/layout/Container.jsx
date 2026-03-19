import { cn } from "../../utils/cn"

export function Container({ children, className, size = "default" }) {
  const sizeVariants = {
    sm: "max-w-4xl",
    default: "max-w-7xl",
    lg: "max-w-8xl",
    full: "max-w-full"
  }

  return (
    <div className={cn(
      "mx-auto px-4 sm:px-6 lg:px-8",
      sizeVariants[size],
      className
    )}>
      {children}
    </div>
  )
}