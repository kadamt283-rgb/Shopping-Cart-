import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, ShoppingBag, Home } from 'lucide-react'
import toast from 'react-hot-toast'
import Loader from '../components/Loader'

const Success = ({ getUser }) => {

  const [loading, setLoading] = useState(true)
  const [showConfetti, setShowConfetti] = useState(false)
  const navigate = useNavigate()

  const clearCart = async () => {

    const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/clear`, {
      credentials: 'include'
    })
    const data = await res.json()
    if (data.success) {
      getUser()
      toast.success('Order placed successfully! 🎉')
      setShowConfetti(true)
    }
    setLoading(false)
  }

  useEffect(() => {
    clearCart()
  }, [])

  if (loading) {
    return <Loader />
  }

  return (
    <div className='min-h-screen pt-20 pb-10 flex items-center justify-center px-4 relative overflow-hidden'>
      {/* Animated Background */}
      <div className='absolute inset-0 bg-gradient-to-br from-green-50 via-teal-50 to-blue-50'>
        <div className='absolute inset-0 opacity-30'>
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className='absolute rounded-full bg-gradient-to-r from-green-400 to-teal-400'
              style={{
                width: Math.random() * 100 + 50 + 'px',
                height: Math.random() * 100 + 50 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
                animationDelay: Math.random() * 5 + 's'
              }}
            />
          ))}
        </div>
      </div>

      {/* Success Card */}
      <div className='relative z-10 w-full max-w-md'>
        <div className='bg-white/90 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 text-center transform transition-all duration-500 hover:scale-105'>

          {/* Success Icon with Animation */}
          <div className='relative inline-block mb-6'>
            <div className='absolute inset-0 bg-green-400 rounded-full blur-2xl opacity-50 animate-pulse'></div>
            <div className='relative bg-gradient-to-br from-green-400 to-teal-500 rounded-full p-6 shadow-xl animate-bounce'>
              <CheckCircle className='w-16 h-16 text-white' strokeWidth={2.5} />
            </div>
          </div>

          {/* Success Message */}
          <h1 className='text-3xl font-bold text-gray-800 mb-3'>
            Order Successful! 🎉
          </h1>

          <p className='text-gray-600 mb-2 text-lg'>
            Thank you for your purchase!
          </p>

          <p className='text-gray-500 mb-8'>
            Your order has been placed successfully and is being processed.
          </p>

          {/* Order Details Box */}
          <div className='bg-gradient-to-r from-green-50 to-teal-50 rounded-2xl p-6 mb-8 border-2 border-green-200'>
            <div className='flex items-center justify-center mb-3'>
              <ShoppingBag className='w-6 h-6 text-green-600 mr-2' />
              <h3 className='text-lg font-semibold text-gray-800'>What's Next?</h3>
            </div>
            <ul className='text-left text-gray-600 space-y-2 text-sm'>
              <li className='flex items-start'>
                <span className='text-green-500 mr-2 mt-1'>✓</span>
                <span>You'll receive an order confirmation email shortly</span>
              </li>
              <li className='flex items-start'>
                <span className='text-green-500 mr-2 mt-1'>✓</span>
                <span>We'll notify you when your order ships</span>
              </li>
              <li className='flex items-start'>
                <span className='text-green-500 mr-2 mt-1'>✓</span>
                <span>Track your order status anytime</span>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className='space-y-3'>
            <button
              onClick={() => navigate('/')}
              className='w-full py-3 px-6 bg-gradient-to-r from-green-500 to-teal-600 text-white font-semibold rounded-xl shadow-lg hover:from-green-600 hover:to-teal-700 focus:outline-none focus:ring-4 focus:ring-green-300 transition-all duration-300 transform hover:scale-105 flex items-center justify-center'
            >
              <Home className='w-5 h-5 mr-2' />
              Continue Shopping
            </button>

            <button
              onClick={() => navigate('/products')}
              className='w-full py-3 px-6 bg-white text-gray-700 font-semibold rounded-xl shadow-md hover:shadow-lg border-2 border-gray-200 hover:border-green-300 focus:outline-none focus:ring-4 focus:ring-green-200 transition-all duration-300 transform hover:scale-105 flex items-center justify-center'
            >
              <ShoppingBag className='w-5 h-5 mr-2' />
              Browse Products
            </button>
          </div>

        </div>
      </div>

      {/* CSS for animations */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) rotate(0deg);
          }
          50% {
            transform: translateY(-20px) rotate(180deg);
          }
        }
      `}</style>
    </div>
  )
}

export default Success
