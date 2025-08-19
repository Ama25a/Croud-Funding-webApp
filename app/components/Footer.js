import React from 'react'

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className='relative bg-gradient-to-r from-blue-950/90 to-purple-950/90 backdrop-blur-md border-t border-white/10 shadow-2xl text-white'>
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600/5 to-blue-600/5"></div>
      <div className="absolute top-0 left-1/3 w-24 h-24 bg-purple-500/10 rounded-full blur-2xl animate-pulse"></div>
      <div className="absolute bottom-0 right-1/3 w-32 h-32 bg-blue-500/10 rounded-full blur-2xl animate-pulse delay-1000"></div>
      
      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between px-6 md:px-8 py-6 md:py-8">
        <div className="flex items-center gap-3 mb-4 md:mb-0">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-lg opacity-50"></div>
            <img className='relative w-8 h-8 drop-shadow-lg' src="tea.gif" alt="Tea Icon" />
          </div>
          <span className='text-lg font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent'>
            Get Me a Chai!
          </span>
        </div>
        
        <div className="text-center md:text-right">
          <p className='text-gray-300 font-medium'>
            Copyright &copy; {year} Get me A Chai - All rights reserved!
          </p>
          <p className='text-sm text-gray-400 mt-1'>
            Supporting creators, one chai at a time ☕
          </p>
        </div>
      </div>
    </footer>
  )
}
