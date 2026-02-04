import React from 'react'
import { useNavigate } from 'react-router-dom'
import { XCircle, ShoppingCart, Home } from 'lucide-react'

const Cancel = () => {
  const navigate = useNavigate()

  return (
    <div className='min-h-screen pt-20 pb-10 flex items-center justify-center px-4 relative overflow-hidden'>
      {/* Animated Background */}
      <div className='absolute inset-0 bg-gradient-to-br from-red-50 via-orange-50 to-yellow-50'>
        <div className='absolute inset-0 opacity-20'>
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className='absolute rounded-full bg-gradient-to-r from-red-300 to-orange-300'
              style={{
                width: Math.random() * 80 + 40 + 'px',
                height: Math.random() * 80 + 40 + 'px',
                left: Math.random() * 100 + '%',
                top: Math.random() * 100 + '%',
                animation: `float ${Math.random() * 10 + 10}s ease-in-out infinite`,
                animationDelay: Math.random() * 5 + 's'
              }}
            />
          ))}
        </div>
      </div>

      {/* Cancel Card */}
      <div className='relative z-10 w-full max-w-md'>
        <div className='bg-white/90 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border border-white/20 text-center transform transition-all duration-500 hover:scale-105'>

          {/* Cancel Icon */}
          <div className='relative inline-block mb-6'>
            <div className='absolute inset-0 bg-red-400 rounded-full blur-2xl opacity-50 animate-pulse'></div>
            <div className='relative bg-gradient-to-br from-red-400 to-orange-500 rounded-full p-6 shadow-xl'>
              <XCircle className='w-16 h-16 text-white' strokeWidth={2.5} />
            </div>
          </div>

          {/* Cancel Message */}
          <h1 className='text-3xl font-bold text-gray-800 mb-3'>
            Order Cancelled
          </h1>

          <p className='text-gray-600 mb-2 text-lg'>
            Your order has been cancelled
          </p>

          <p className='text-gray-500 mb-8'>
            No charges have been made to your account. Feel free to continue shopping!
          </p>

          {/* Info Box */}
          <div className='bg-gradient-to-r from-orange-50 to-yellow-50 rounded-2xl p-6 mb-8 border-2 border-orange-200'>
            <h3 className='text-lg font-semibold text-gray-800 mb-3'>Need Help?</h3>
            <p className='text-gray-600 text-sm'>
              If you encountered any issues during checkout or have questions, please contact our support team.
            </p>
          </div>

          {/* Action Buttons */}
          <div className='space-y-3'>
            <button
              onClick={() => navigate('/cart')}
              className='w-full py-3 px-6 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-xl shadow-lg hover:from-orange-600 hover:to-red-700 focus:outline-none focus:ring-4 focus:ring-orange-300 transition-all duration-300 transform hover:scale-105 flex items-center justify-center'
            >
              <ShoppingCart className='w-5 h-5 mr-2' />
              Return to Cart
            </button>

            <button
              onClick={() => navigate('/')}
              className='w-full py-3 px-6 bg-white text-gray-700 font-semibold rounded-xl shadow-md hover:shadow-lg border-2 border-gray-200 hover:border-orange-300 focus:outline-none focus:ring-4 focus:ring-orange-200 transition-all duration-300 transform hover:scale-105 flex items-center justify-center'
            >
              <Home className='w-5 h-5 mr-2' />
              Go to Home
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

export default Cancel
