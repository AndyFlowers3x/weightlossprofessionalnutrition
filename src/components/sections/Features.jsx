import { motion } from "framer-motion"
import { User, Users, Target, Heart, Zap, Shield } from "lucide-react"
import { Container } from "../layout/Container"
import { Card } from "../ui/Card"

export function Features() {
  const features = [
    {
      icon: User,
      title: "Personalized Plans",
      description: "Every client receives a nutrition plan designed specifically for their metabolism and lifestyle.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Users,
      title: "Expert Guidance", 
      description: "Work with experienced nutrition professionals supporting your progress every step of the way.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: Target,
      title: "Sustainable Habits",
      description: "Our focus is creating long-term habits that help maintain your results for life.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: Heart,
      title: "Health Focused",
      description: "Reduce inflammation and boost energy with science-backed nutrition strategies.",
      gradient: "from-red-500 to-pink-500"
    },
    {
      icon: Zap,
      title: "Quick Results",
      description: "See improvements in energy levels and overall wellness within the first few weeks.",
      gradient: "from-yellow-500 to-orange-500"
    },
    {
      icon: Shield,
      title: "Proven Methods",
      description: "Our approach is backed by years of research and thousands of successful transformations.",
      gradient: "from-indigo-500 to-purple-500"
    }
  ]

  return (
    <section id="features" className="py-20 bg-gray-50">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-dark-900 mb-6">
            Why Choose Our 
            <span className="text-gradient"> Program</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the key benefits that make our nutrition program the perfect choice 
            for your health transformation journey.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <Card className="h-full group cursor-pointer">
                <div className="text-center">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} mb-6 shadow-lg`}
                  >
                    <feature.icon className="w-8 h-8 text-white" />
                  </motion.div>
                  
                  <h3 className="text-xl font-bold text-dark-900 mb-4 group-hover:text-primary-600 transition-colors">
                    {feature.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  )
}