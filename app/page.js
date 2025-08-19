import Image from "next/image";
import Link from "next/link";
export default function Home({username}) {
  return (
    <>
      {/* Hero Section with enhanced styling */}
      <div className="flex justify-center flex-col items-center text-white min-h-[60vh] text-center gap-6 px-4 py-12 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-indigo-900/20"></div>
        <div className="absolute top-10 left-10 w-20 h-20 bg-purple-500/10 rounded-full blur-xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse delay-1000"></div>
        
        <div className="relative z-10">
          <div className="font-bold text-5xl md:text-7xl flex flex-wrap justify-center items-center gap-3 mb-6 animate-fade-in"> 
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              Buy Me a Chai
            </span>
            <span className="transform hover:scale-110 transition-transform duration-300">
              <img src="/tea.gif" alt="TeaImage" className="w-20 md:w-24 drop-shadow-lg" />
            </span>
          </div>
          
          <p className="max-w-3xl text-lg md:text-xl text-gray-300 leading-relaxed mb-8 animate-fade-in-up">
            Support your favorite creators by buying them a chai! Your contributions help them continue creating amazing content.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in-up delay-300">
            <Link href={"/login"}>
              <button type="button" className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 focus:ring-4 focus:outline-none focus:ring-purple-300 font-semibold rounded-xl text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg">
                <span className="relative z-10">Start Here</span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
              </button>
            </Link>
            
            <Link href={"/about"}>
              <button type="button" className="group relative px-8 py-4 bg-transparent border-2 border-purple-500 hover:bg-purple-500/10 focus:ring-4 focus:outline-none focus:ring-purple-300 font-semibold rounded-xl text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl">
                <span className="relative z-10">Read More</span>
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative separator */}
      <div className="relative h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30 mx-8">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 h-full animate-pulse"></div>
      </div>

      {/* Features Section with enhanced cards */}
      <div className="text-white container mx-auto px-4 pb-20 pt-20">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-16 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Your Fans can buy your Chai
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 max-w-6xl mx-auto">
          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                  <img src="/man.gif" alt="Fan Support" width={88} className="relative bg-gradient-to-br from-slate-600 to-slate-700 rounded-full p-3 hover:bg-gradient-to-br hover:from-purple-600 hover:to-blue-600 transition-all duration-500 transform group-hover:scale-110 shadow-lg" />
                </div>
                <h3 className="font-bold text-xl text-purple-300 group-hover:text-purple-200 transition-colors duration-300">Fans want to help</h3>
                <p className="text-center text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Your fans are available to help you</p>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                  <img src="/coin.gif" alt="Donations" width={88} className="relative bg-gradient-to-br from-slate-600 to-slate-700 rounded-full p-3 hover:bg-gradient-to-br hover:from-green-600 hover:to-emerald-600 transition-all duration-500 transform group-hover:scale-110 shadow-lg" />
                </div>
                <h3 className="font-bold text-xl text-green-300 group-hover:text-green-200 transition-colors duration-300">Secure Payments</h3>
                <p className="text-center text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Safe and easy transaction process</p>
              </div>
            </div>
          </div>

          <div className="group relative">
            <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-rose-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
            <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-pink-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
              <div className="flex flex-col items-center justify-center space-y-4">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                  <img src="/group.gif" alt="Community" width={88} className="relative bg-gradient-to-br from-slate-600 to-slate-700 rounded-full p-3 hover:bg-gradient-to-br hover:from-pink-600 hover:to-rose-600 transition-all duration-500 transform group-hover:scale-110 shadow-lg" />
                </div>
                <h3 className="font-bold text-xl text-pink-300 group-hover:text-pink-200 transition-colors duration-300">Growing Community</h3>
                <p className="text-center text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Join our supportive creator community</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative separator */}
      <div className="relative h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent opacity-30 mx-8">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-blue-400 h-full animate-pulse"></div>
      </div>

      {/* Video Section with enhanced styling */}
      <div className="text-white container mx-auto px-4 pb-20 pt-20 flex flex-col items-center justify-center">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          Learn More About Us
        </h1>
        
        <div className="relative group max-w-4xl w-full">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
          <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-4 hover:border-purple-500/50 transition-all duration-500">
            <div className="w-full aspect-video rounded-xl overflow-hidden shadow-2xl">
              <iframe
                className="w-full h-full"
                src="https://www.youtube.com/embed/ux7F4DFEd5A?si=yx1PEUrLU9HLtXpL"
                title="YouTube video player"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>

    </>
  );
}
