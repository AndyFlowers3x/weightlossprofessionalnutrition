import { motion } from "framer-motion"
import { Link } from "react-router-dom"
import { Instagram, Facebook, Twitter, Mail, Phone, MapPin } from "lucide-react"
import { Container } from "./Container"
import logo from "../../assets/logo.png"

export function Footer() {
  const footerLinks = [
    {
      title: "Company",
      links: [
        { name: "Home", path: "/" },
        { name: "About Us", path: "/about" },
        { name: "Products", path: "/products" },
        { name: "Contact", path: "/contact" }
      ]
    },
    {
      title: "Services",
      links: [
        { name: "Nutrition Plans", path: "/#features" },
        { name: "Health Coaching", path: "/about" },
        { name: "Meal Planning", path: "/products" },
        { name: "Wellness Support", path: "/contact" }
      ]
    }
  ]

  const socialLinks = [
    { 
      icon: Instagram, 
      href: "https://www.instagram.com/weightlosspronutrition?igsh=MXdqMmg4N2FqMnM2cg==",
      color: "hover:text-pink-500"
    },
    { 
      icon: Facebook, 
      href: "https://www.facebook.com/share/18QNkc6i2o/?mibextid=wwXIfr",
      color: "hover:text-blue-500"
    },
    { 
      icon: Twitter, 
      href: "#",
      color: "hover:text-blue-400"
    }
  ]

  return (
    <footer className="bg-dark-900 text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-blue-500/20" />
      </div>

      <Container className="relative">
        {/* Main Footer Content */}
        <div className="py-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-2"
            >
              <Link to="/" className="flex items-center space-x-3 mb-6 group">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <img src={logo} alt="Logo" className="w-12 h-12" />
                </motion.div>
                <div>
                  <span className="text-2xl font-bold">
                    Weightloss
                    <span className="text-gradient">Nutrition</span>
                  </span>
                </div>
              </Link>
              
              <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
                Professional nutrition programs designed to help people achieve 
                sustainable health and long-term wellness through personalized guidance.
              </p>

              {/* Contact Info */}
              <div className="space-y-3">
                <motion.a
                  whileHover={{ x: 5 }}
                  href="mailto:info@weightlossnutrition.com"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  info@weightlossnutrition.com
                </motion.a>
                <motion.a
                  whileHover={{ x: 5 }}
                  href="https://wa.me/19039190203"
                  className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5" />
                  (903) 919-0203
                </motion.a>
              </div>
            </motion.div>

            {/* Links Sections */}
            {footerLinks.map((section, index) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
              >
                <h4 className="text-lg font-semibold mb-6 text-white">
                  {section.title}
                </h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        to={link.path}
                        className="text-gray-400 hover:text-white transition-colors duration-200 hover:translate-x-1 inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            
            {/* Copyright */}
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gray-400 text-sm"
            >
              © 2026 Weightloss Professional Nutrition. All rights reserved.
            </motion.p>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center gap-4"
            >
              <span className="text-gray-400 text-sm mr-2">Follow Us:</span>
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-2 rounded-lg bg-gray-800 text-gray-400 transition-colors duration-200 ${social.color}`}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>
        </div>
      </Container>
    </footer>
  )
}