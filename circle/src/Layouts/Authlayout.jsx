import React from 'react'
import { Outlet } from 'react-router-dom'

export default function Authlayout() {
  return (
    <div className="flex min-h-screen w-full">
     
      <div className="flex-1 bg-gradient-to-br from-blue-600 via-blue-500 to-blue-700 flex items-center justify-center p-12 overflow-auto">
        <div className="max-w-2xl w-full text-white space-y-8">
         
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white/20 backdrop-blur-sm rounded-2xl w-14 h-14 flex items-center justify-center">
                <span className="text-2xl font-bold">S</span>
              </div>
              <h1 className="text-3xl font-bold">SocialHub</h1>
            </div>
            
            <div>
              <h2 className="text-5xl font-bold mb-2">Welcome Back</h2>
              <h2 className="text-5xl font-bold text-blue-200">to SocialHub App</h2>
            </div>
            
            <p className="text-lg text-blue-100">
              Signin to connect people all over the world
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-2 gap-4">
            {/* Real-time Chat */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all">
              <div className="bg-green-400/80 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <i className="fa-regular fa-message text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-1">Real-time Chat</h3>
              <p className="text-blue-100 text-sm">Instant messaging</p>
            </div>

            {/* Share Media */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all">
              <div className="bg-purple-400/80 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <i className="fa-solid fa-image text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-1">Share Media</h3>
              <p className="text-blue-100 text-sm">Photos & videos</p>
            </div>

            {/* Smart Alerts */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all">
              <div className="bg-pink-400/80 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <i className="fa-solid fa-bell text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-1">Smart Alerts</h3>
              <p className="text-blue-100 text-sm">Stay updated</p>
            </div>

            {/* Communities */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-all">
              <div className="bg-blue-400/80 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                <i className="fa-solid fa-users text-white text-xl"></i>
              </div>
              <h3 className="font-semibold text-lg mb-1">Communities</h3>
              <p className="text-blue-100 text-sm">Find your tribe</p>
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center justify-between py-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <i className="fa-solid fa-users text-2xl"></i>
                <span className="text-3xl font-bold">2M+</span>
              </div>
              <p className="text-blue-100 text-sm">Active Users</p>
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-1">
                <i className="fa-solid fa-heart text-2xl"></i>
                <span className="text-3xl font-bold">10M+</span>
              </div>
              <p className="text-blue-100 text-sm">Posts Shared</p>
            </div>
            
            <div>
              <div className="flex items-center gap-2 mb-1">
                <i className="fa-solid fa-message text-2xl"></i>
                <span className="text-3xl font-bold">50M+</span>
              </div>
              <p className="text-blue-100 text-sm">Messages Sent</p>
            </div>
          </div>

          {/* Testimonial */}
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <i key={i} className="fa-solid fa-star text-yellow-400 text-lg"></i>
              ))}
            </div>
            
            <p className="text-lg italic mb-6 leading-relaxed">
              "SocialHub has completely changed how I connect with friends and discover new communities. The experience is seamless!"
            </p>
            
            <div className="flex items-center gap-4">
              <img 
                src="/circle/public/alex-avatar-BLDJqiDr.png" 
                alt="Alex Johnson" 
                className="w-14 h-14 rounded-full object-cover ring-2 ring-white/30"
              />
              <div>
                <p className="font-semibold text-lg">Alex Johnson</p>
                <p className="text-blue-100 text-sm">Product Designer</p>
              </div>
            </div>
          </div>
        </div>
      </div>

     <div className="w-1/2 bg-gray-50 flex items-center justify-center min-h-screen">
  <div className="w-full max-w-md">
    <Outlet />
  </div>
</div>

    </div>
  )
}