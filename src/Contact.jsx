import { Link } from "react-router-dom"
import logo from "./assets/logo.png"

function Contact() {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* Navbar */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center space-x-3">
              <img src={logo} alt="Logo" className="w-10 h-10" />
              <span className="text-xl font-bold text-gray-900">
                Weightloss<span className="gradient-text">Nutrition</span>
              </span>
            </Link>

            <div className="flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-purple-600 transition-colors">Home</Link>
              <Link to="/about" className="text-gray-700 hover:text-purple-600 transition-colors">About</Link>
              <Link to="/products" className="text-gray-700 hover:text-purple-600 transition-colors">Products</Link>
              <Link to="/contact" className="text-purple-600 font-semibold">Contact</Link>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Link to="/" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-8 transition-colors">
            ← Back to Home
          </Link>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Contact <span className="text-yellow-300">Our Team</span>
          </h1>
          
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Have questions about our nutrition programs or supplements? Our team is ready 
            to guide you on your health journey.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Get In <span className="gradient-text">Touch</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose the best way to reach us. We're here to answer your questions 
              and help you start your health transformation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "📧",
                title: "Email",
                description: "Send us an email and our team will respond with information about our programs.",
                action: "info@weightlossnutrition.com",
                href: "mailto:info@weightlossnutrition.com",
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                icon: "💬",
                title: "WhatsApp",
                description: "Chat directly with us to ask questions or request information about our services.",
                action: "Chat on WhatsApp",
                href: "https://wa.me/19039190203",
                extra: "(903) 919-0203",
                gradient: "from-green-500 to-emerald-500"
              },
              {
                icon: "🕒",
                title: "Business Hours",
                description: "Monday – Friday, 9:00 AM – 6:00 PM",
                action: "Our team will respond during business hours.",
                gradient: "from-purple-500 to-pink-500"
              }
            ].map((method, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${method.gradient} mb-6 text-2xl`}>
                  {method.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {method.title}
                </h3>
                
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {method.description}
                </p>

                {method.href ? (
                  <div className="space-y-3">
                    <a
                      href={method.href}
                      target={method.href.startsWith('http') ? '_blank' : undefined}
                      rel={method.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                      className="inline-block px-6 py-3 gradient-bg text-white rounded-xl font-semibold hover:shadow-glow transition-all duration-300"
                    >
                      {method.action}
                    </a>
                    {method.extra && (
                      <p className="text-sm text-gray-500 font-medium">
                        {method.extra}
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 font-medium">
                    {method.action}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Start Your Health <span className="gradient-text">Journey</span>
          </h2>
          
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Take the first step toward better health with personalized nutrition guidance.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <button className="gradient-bg text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-glow transition-all duration-300">
                Back to Home
              </button>
            </Link>
            <Link to="/products">
              <button className="bg-white text-purple-600 border-2 border-purple-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-purple-600 hover:text-white transition-all duration-300">
                View Products
              </button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Contact