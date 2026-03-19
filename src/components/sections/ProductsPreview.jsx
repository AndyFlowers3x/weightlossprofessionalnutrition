import { motion } from "framer-motion"
import { ArrowRight, Package, Zap, Heart } from "lucide-react"
import { Link } from "react-router-dom"
import { Container } from "../layout/Container"
import { Button } from "../ui/Button"
import { Card } from "../ui/Card"

export function ProductsPreview() {
  const productCategories = [
    {
      icon: Package,
      title: "Meal Replacements",
      description: "Nutritious and delicious meal options",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: Zap,
      title: "Energy Boosters", 
      description: "Natural supplements for sustained energy",
      color: "from-yellow-500 to-orange-500"
    },
    {
      icon: Heart,
      title: "Wellness Support",
      description: "Products for overall health optimization",
      color: "from-pink-500 to-red-500"
    }
  ]

  return (
    <section className="py-20 bg-white">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">
            Nutrition 
            <span className="text-gradient"> Products</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Complement your nutrition program with products designed to support 
            metabolism, recovery and energy.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {productCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="text-center group">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${category.color} mb-6 shadow-lg`}
                >
                  <category.icon className="w-8 h-8 text-white" />
                </motion.div>
                
                <h3 className="text-xl font-bold text-dark-900 mb-4 group-hover:text-primary-600 transition-colors">
                  {category.title}
                </h3>
                
                <p className="text-gray-600">
                  {category.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-center"
        >
          <Link to="/products">
            <Button size="lg" className="group animate-glow">
              View All Products
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </motion.div>
      </Container>
    </section>
  )
}