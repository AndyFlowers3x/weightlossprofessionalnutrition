import { useState, useCallback } from "react"
import { Link } from "react-router-dom"
import logo from "./assets/logo.png"

// Importar imágenes de productos
import golden_pan from "./assets/golden_pan.jpeg"
import chocolate_chip from "./assets/chocolate_chip.jpeg"
import oatmeal_mapple from "./assets/oatmeal_mapple.jpeg"
import hot_chocolate from "./assets/hot_chocolate.jpeg"
import chocolate_peanut from "./assets/chocolate_peanut.jpeg"
import vanilla_drink from "./assets/vanilla_drink.jpeg"

const PRODUCTS = [
  {
    id: 1,
    img: golden_pan,
    name: "Golden Pancake",
    category: "Breakfast",
    badge: "Best Seller",
    tag: "🌾 High Fiber",
    description: "Our Golden Pancakes offer a delicious and healthy way to start your day. Perfect for maintaining your energy and supporting your wellness goals.",
  },
  {
    id: 2,
    img: chocolate_chip,
    name: "Chocolate Chip Pancake", 
    category: "Breakfast",
    tag: "🍫 Antioxidants",
    description: "Delicious chocolate chip pancakes that satisfy your sweet tooth while providing essential nutrients for your health journey.",
  },
  {
    id: 3,
    img: oatmeal_mapple,
    name: "Maple Brown Sugar Oatmeal",
    category: "Breakfast",
    badge: "New",
    tag: "🌿 Whole grain",
    description: "Enjoy the comfort of a breakfast classic with the warm flavor of maple and brown sugar. Sustained energy all morning long.",
  },
  {
    id: 4,
    img: hot_chocolate,
    name: "Hot Chocolate",
    category: "Drinks",
    tag: "☕ Revitalizing",
    description: "A healthy and delicious hot beverage that satisfies your sweet cravings while supporting your nutritional needs.",
  },
  {
    id: 5,
    img: chocolate_peanut,
    name: "Choco Peanut Butter Shake",
    category: "Shakes",
    badge: "Popular",
    tag: "💪 High protein",
    description: "Enjoy the rich flavor of Chocolate with Peanut Butter as a shake or pudding—a powerful protein boost in every serving.",
  },
  {
    id: 6,
    img: vanilla_drink,
    name: "Vanilla Drink Mix",
    category: "Drinks", 
    tag: "🍦 Smooth and creamy",
    description: "A smooth and creamy vanilla blend that gives you a delicious nutritional boost. Light on calories, big on flavor.",
  }
]

const ORDER_EMAIL = "alisoncedillo7615@gmail.com"

function CartItem({ item, onQty, onRemove }) {
  return (
    <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
      <img src={item.img} alt={item.name} className="w-16 h-16 object-cover rounded-lg" />
      <div className="flex-1">
        <h4 className="font-semibold text-gray-900">{item.name}</h4>
        <span className="text-sm text-gray-500">{item.category}</span>
        <div className="flex items-center gap-2 mt-2">
          <button 
            onClick={() => onQty(item.id, -1)}
            className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
          >
            −
          </button>
          <span className="w-8 text-center font-semibold">{item.qty}</span>
          <button 
            onClick={() => onQty(item.id, +1)}
            className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300 transition-colors"
          >
            +
          </button>
        </div>
      </div>
      <button
        onClick={() => onRemove(item.id)}
        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
      >
        ✕
      </button>
    </div>
  )
}
export default function Products() {
  const [cart, setCart] = useState([])
  const [drawerOpen, setDrawer] = useState(false)
  const [added, setAdded] = useState({})

  const totalItems = cart.reduce((s, i) => s + i.qty, 0)

  const addToCart = useCallback((product) => {
    setCart(prev => {
      const exists = prev.find(i => i.id === product.id)
      return exists
        ? prev.map(i => i.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { id: product.id, name: product.name, category: product.category, img: product.img, qty: 1 }]
    })
    setAdded(prev => ({ ...prev, [product.id]: true }))
    setTimeout(() => setAdded(prev => ({ ...prev, [product.id]: false })), 1000)
  }, [])

  const changeQty = useCallback((id, delta) => {
    setCart(prev =>
      prev
        .map(i => i.id === id ? { ...i, qty: i.qty + delta } : i)
        .filter(i => i.qty > 0)
    )
  }, [])

  const removeItem = useCallback((id) => {
    setCart(prev => prev.filter(i => i.id !== id))
  }, [])

  const sendOrder = () => {
    if (cart.length === 0) return

    const productLines = cart
      .map(i => `  • ${i.name} (${i.category}) — Cantidad: ${i.qty}`)
      .join("\n")

    const body = encodeURIComponent(
      `Hola, estoy interesado/a en los siguientes productos para mayor información:\n\n${productLines}\n\nQuedo en espera de su respuesta.\n\nGracias.`
    )
    const subject = encodeURIComponent("Consulta de productos — WeightlossNutrition")

    window.location.href = `mailto:${ORDER_EMAIL}?subject=${subject}&body=${body}`
  }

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
              <Link to="/" className="text-gray-700 hover:text-purple-600 transition-colors">← Back</Link>
              
              <button
                onClick={() => setDrawer(true)}
                className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors"
              >
                🛒 Cart
                {totalItems > 0 && (
                  <span className="bg-yellow-400 text-purple-900 px-2 py-1 rounded-full text-xs font-bold">
                    {totalItems}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {/* Hero Section */}
      <section className="py-20 gradient-bg text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Our <span className="text-yellow-300">Healthy Products</span>
          </h1>
          
          <p className="text-xl text-white/90 leading-relaxed max-w-3xl mx-auto">
            Nutritious meals and shakes designed to support your journey to wellness—without sacrificing taste.
          </p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PRODUCTS.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="relative">
                  {product.badge && (
                    <span className="absolute top-3 left-3 z-10 bg-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                </div>
                
                <div className="p-6 space-y-3">
                  <span className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium">
                    {product.category}
                  </span>
                  
                  <h3 className="text-xl font-bold text-gray-900">
                    {product.name}
                  </h3>
                  
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {product.description}
                  </p>
                  
                  <div className="flex items-center justify-between pt-4">
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-medium">
                      {product.tag}
                    </span>
                    
                    <button
                      onClick={() => addToCart(product)}
                      className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 ${
                        added[product.id] 
                          ? "bg-green-500 text-white" 
                          : "gradient-bg text-white hover:shadow-glow"
                      }`}
                    >
                      {added[product.id] ? "✓ Added!" : "+ Add to Cart"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Drawer Overlay */}
      {drawerOpen && (
        <div
          onClick={() => setDrawer(false)}
          className="fixed inset-0 bg-black/50 z-50"
        />
      )}

      {/* Cart Drawer */}
      {drawerOpen && (
        <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                🛒 Your Cart
              </h2>
              <button
                onClick={() => setDrawer(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                ✕
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🛒</div>
                <p className="text-gray-500 mb-2">Your cart is empty</p>
                <p className="text-sm text-gray-400">Add products from our catalog</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <CartItem
                    key={item.id}
                    item={item}
                    onQty={changeQty}
                    onRemove={removeItem}
                  />
                ))}
              </div>
            )}
          </div>

          {cart.length > 0 && (
            <div className="p-6 border-t border-gray-200 space-y-4">
              <div className="bg-gray-50 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-2">Order Summary:</h3>
                {cart.map(item => (
                  <div key={item.id} className="flex justify-between text-sm text-gray-600">
                    <span>• {item.name}</span>
                    <span>× {item.qty}</span>
                  </div>
                ))}
              </div>
              
              <button
                onClick={sendOrder}
                className="w-full gradient-bg text-white py-4 rounded-xl font-bold text-lg hover:shadow-glow transition-all duration-300"
              >
                📧 Request Information by Email
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  )
}