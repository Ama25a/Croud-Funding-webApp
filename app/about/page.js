import React from 'react';

const About = () => {
    return (
        <div className="min-h-screen py-12 px-4">
            <div className="container mx-auto max-w-6xl">
                {/* Hero Section */}
                <div className="text-center mb-16">
                    <div className="flex justify-center mb-6">
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-2xl opacity-50"></div>
                            <img className='relative w-24 h-24 drop-shadow-lg' src="tea.gif" alt="Tea Icon" />
                        </div>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                        About Get Me a Chai
                    </h1>
                    <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
                        Get Me a Chai is a crowdfunding platform designed for creators to fund their projects with the support of their fans. It&apos;s a space where your fans can directly contribute to your creative endeavors by buying you a chai. Unlock the potential of your fanbase and bring your projects to life.
                    </p>
                </div>

                {/* How It Works Section */}
                <div className="mb-20">
                    <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                        How It Works
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                            <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                                <div className="flex items-center mb-6">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                                        <img className="relative w-20 h-20 rounded-full mr-4 bg-gradient-to-br from-slate-600 to-slate-700 p-2 shadow-lg" src="/group.gif" alt="Fans Want to Collaborate" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-2 text-purple-300 group-hover:text-purple-200 transition-colors duration-300">Fans Want to Collaborate</h3>
                                        <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Your fans are enthusiastic about collaborating with you on your projects.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                            <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                                <div className="flex items-center mb-6">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-500"></div>
                                        <img className="relative w-20 h-20 rounded-full mr-4 bg-gradient-to-br from-slate-600 to-slate-700 p-2 shadow-lg" src="/coin.gif" alt="Support Through Chai" />
                                    </div>
                                    <div>
                                        <h3 className="text-2xl font-bold mb-2 text-green-300 group-hover:text-green-200 transition-colors duration-300">Support Through Chai</h3>
                                        <p className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Receive support from your fans in the form of chai purchases, directly contributing to your project funding.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Benefits Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
                    {/* Benefits for Creators */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                        <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                                Benefits for Creators
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Direct financial support from your fanbase</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Engage with your fans on a more personal level</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Access to a platform tailored for creative projects</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Benefits for Fans */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                        <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                            <h2 className="text-3xl font-bold mb-6 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                                Benefits for Fans
                            </h2>
                            <ul className="space-y-4">
                                <li className="flex items-start">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Directly contribute to the success of your favorite creators</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Exclusive rewards and perks for supporting creators</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-2 h-2 bg-green-400 rounded-full mt-2 mr-3 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Be part of the creative process and connect with creators</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Additional Benefits Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Collaboration */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-rose-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                        <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-pink-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                            <h3 className="text-xl font-bold mb-4 text-pink-300 group-hover:text-pink-200 transition-colors duration-300">Benefits of Collaboration</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Unlock new opportunities through collaboration</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Expand your network and reach</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Combine skills and resources</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Community Engagement */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-yellow-600/20 to-orange-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                        <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-yellow-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                            <h3 className="text-xl font-bold mb-4 text-yellow-300 group-hover:text-yellow-200 transition-colors duration-300">Community Engagement</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Interact with supportive community</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Receive valuable feedback</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-yellow-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Participate in discussions</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Resources */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                        <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-indigo-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                            <h3 className="text-xl font-bold mb-4 text-indigo-300 group-hover:text-indigo-200 transition-colors duration-300">Access to Resources</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Tutorials, templates, and tools</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Guidance and mentorship</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Industry trends and best practices</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Recognition */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-600/20 to-cyan-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                        <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-teal-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                            <h3 className="text-xl font-bold mb-4 text-teal-300 group-hover:text-teal-200 transition-colors duration-300">Recognition & Exposure</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Showcase work globally</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Feature in promotional materials</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-teal-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Build portfolio and credibility</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Supportive Community */}
                    <div className="group relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-rose-600/20 to-pink-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                        <div className="relative bg-gradient-to-br from-gray-900/50 to-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-rose-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                            <h3 className="text-xl font-bold mb-4 text-rose-300 group-hover:text-rose-200 transition-colors duration-300">Supportive Community</h3>
                            <ul className="space-y-2 text-sm">
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-rose-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Values creativity and diversity</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-rose-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Find encouragement and inspiration</span>
                                </li>
                                <li className="flex items-start">
                                    <div className="w-1.5 h-1.5 bg-rose-400 rounded-full mt-2 mr-2 flex-shrink-0"></div>
                                    <span className="text-gray-300 group-hover:text-gray-200 transition-colors duration-300">Collaborate and share resources</span>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default About;

export const metadata = {
    title: "About - Get Me A Chai",
}
   