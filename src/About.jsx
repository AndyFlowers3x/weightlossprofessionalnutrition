import { Link } from "react-router-dom"
import logo from "./assets/logo.png"

function About() {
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
              <Link to="/about" className="text-purple-600 font-semibold">About</Link>
              <Link to="/products" className="text-gray-700 hover:text-purple-600 transition-colors">Products</Link>
              <Link to="/contact" className="text-gray-700 hover:text-purple-600 transition-colors">Contact</Link>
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
            About <span className="text-yellow-300">Our Program</span>
          </h1>
          
          <div className="space-y-6 text-xl text-white/90 leading-relaxed max-w-4xl mx-auto">
            <p>
              For over nine years, we've helped individuals reduce inflammation, regain energy, 
              and build sustainable habits through personalized nutrition guidance.
            </p>
            <p>
              Our approach focuses on steady progress, strong support, and long-term health—helping 
              every client create a healthier future.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              { number: "9+", label: "Years Experience", color: "from-purple-500 to-pink-500" },
              { number: "500+", label: "Satisfied Customers", color: "from-blue-500 to-cyan-500" },
              { number: "1000+", label: "Nutrition Plans", color: "from-green-500 to-emerald-500" },
              { number: "95%", label: "Client Satisfaction", color: "from-orange-500 to-red-500" }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center">
                <div className={`text-4xl md:text-5xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                  {stat.number}
                </div>
                <p className="text-gray-600 font-medium text-sm md:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="gradient-text">Approach</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We believe in a holistic approach to nutrition that focuses on sustainable, 
              long-term health improvements rather than quick fixes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "👤",
                title: "Personalized Nutrition",
                description: "Every metabolism is unique. Our nutrition programs are customized to fit your body, lifestyle and personal goals.",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                icon: "🎯",
                title: "Expert Guidance", 
                description: "Our system combines professional nutrition strategies with practical habits to help you transform your health.",
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                icon: "🏆",
                title: "Sustainable Results",
                description: "We focus on long-term results by building healthy habits instead of temporary diets.",
                gradient: "from-green-500 to-emerald-500"
              }
            ].map((value, index) => (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 text-center hover:shadow-xl transition-all duration-300">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r ${value.gradient} mb-6 text-2xl`}>
                  {value.icon}
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className="text-6xl mb-6">❤️</div>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
            Our <span className="gradient-text">Mission</span>
          </h2>
          
          <p className="text-2xl text-gray-700 leading-relaxed mb-10">
            To empower people with the knowledge and tools they need to achieve 
            sustainable wellness and long-term health transformation.
          </p>

          <Link to="/contact">
            <button className="gradient-bg text-white px-8 py-4 rounded-xl font-bold text-lg hover:shadow-glow transition-all duration-300">
              Start Your Journey
            </button>
          </Link>
        </div>
      </section>
    </div>
  )
}

export default About