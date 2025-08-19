"use client"
import React, { useEffect, useState } from 'react'
import Script from 'next/script'
import { fetchuser, fetchpayments, initiate } from '@/actions/useraction'
import { useSearchParams } from 'next/navigation'
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Bounce } from 'react-toastify';
import { useRouter } from 'next/navigation'

const PaymentPage = ({ username }) => {
    const [paymentform, setPaymentform] = useState({name: "", message: "", amount: ""})
    const [currentUser, setcurrentUser] = useState({})
    const [payments, setPayments] = useState([])
    const searchParams = useSearchParams()
    const router = useRouter()

    useEffect(() => {
        getData()
    }, [])

    useEffect(() => {
        if(searchParams.get("paymentdone") == "true"){
        toast('Thanks for your donation!', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "light",
            transition: Bounce,
            });
        }
        router.push(`/${username}`)
    }, [])
    
    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }

    const getData = async () => {
        let u = await fetchuser(username)
        setcurrentUser(u)
        let dbpayments = await fetchpayments(username)
        setPayments(dbpayments) 
    }

    const pay = async (amount) => {
        let a = await initiate(amount, username, paymentform)
        let orderId = a.id
        var options = {
            "key": currentUser.razorpayid,
            "amount": amount,
            "currency": "INR",
            "name": "Get Me A Chai",
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": orderId,
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": {
                "name": "Gaurav Kumar",
                "email": "gaurav.kumar@example.com",
                "contact": "9000090000"
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        }

        var rzp1 = new Razorpay(options);
        rzp1.open();
    }

    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light" />
            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>

            {/* Hero Section with Cover Image */}
            <div className='relative w-full bg-gradient-to-br from-purple-900/20 to-blue-900/20'>
                <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 to-blue-900/10"></div>
                <img className='object-cover w-full h-48 md:h-[350px] shadow-2xl' src={currentUser.coverpic} alt="Cover" />
                
                {/* Profile Picture */}
                <div className='absolute -bottom-20 left-1/2 transform -translate-x-1/2'>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-lg opacity-50"></div>
                        <div className="relative border-4 border-white rounded-full overflow-hidden shadow-2xl">
                            <img className='rounded-full object-cover w-32 h-32 md:w-36 md:h-36' width={144} height={144} src={currentUser.profilepic} alt="Profile" />
                        </div>
                    </div>
                </div>
            </div>

            {/* User Info Section */}
            <div className="pt-24 pb-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    <div className="text-center mb-12">
                        <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                            @{username}
                        </h1>
                        <p className="text-xl text-gray-300 mb-2">
                            Let's help {username} get a chai! ☕
                        </p>
                        <div className="flex justify-center items-center gap-4 text-gray-400">
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path>
                                </svg>
                                <span>{payments.length} Payments</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                </svg>
                                <span>₹{payments.reduce((a, b) => a + b.amount, 0)} raised</span>
                            </div>
                        </div>
                    </div>

                    {/* Payment Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Supporters Leaderboard */}
                        <div className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-blue-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                            <div className="relative bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 hover:border-purple-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                                <h2 className='text-3xl font-bold mb-8 bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent flex items-center gap-3'>
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
                                    </svg>
                                    Top Supporters
                                </h2>
                                
                                {payments.length === 0 ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 mx-auto mb-4 bg-gray-700/50 rounded-full flex items-center justify-center">
                                            <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                                            </svg>
                                        </div>
                                        <p className="text-gray-400 text-lg">No payments yet</p>
                                        <p className="text-gray-500 text-sm">Be the first to support!</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {payments.slice(0, 10).map((p, i) => (
                                            <div key={i} className="group/item flex items-center gap-4 p-4 bg-gray-800/30 rounded-xl hover:bg-gray-800/50 transition-all duration-300 transform hover:scale-105">
                                                <div className="relative">
                                                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-blue-500 rounded-full blur-lg opacity-30 group-hover/item:opacity-50 transition-opacity duration-300"></div>
                                                    <img className="relative w-12 h-12 rounded-full object-cover shadow-lg" src="avatar.gif" alt="user avatar" />
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="font-semibold text-white group-hover/item:text-purple-300 transition-colors duration-300">
                                                            {p.name}
                                                        </span>
                                                        <span className="text-green-400 font-bold">
                                                            ₹{p.amount}
                                                        </span>
                                                    </div>
                                                    <p className="text-gray-400 text-sm italic">
                                                        "{p.message}"
                                                    </p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Payment Form */}
                        <div className="group relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-emerald-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
                            <div className="relative bg-gradient-to-br from-gray-900/80 to-gray-800/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 hover:border-green-500/50 transition-all duration-500 transform hover:-translate-y-2 hover:shadow-2xl">
                                <h2 className='text-3xl font-bold mb-8 bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent flex items-center gap-3'>
                                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                    </svg>
                                    Make a Payment
                                </h2>
                                
                                <div className='space-y-6'>
                                    <div className="relative">
                                        <input 
                                            onChange={handleChange} 
                                            value={paymentform.name} 
                                            name='name' 
                                            type="text" 
                                            className='w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600/50 text-white placeholder-gray-400 focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300' 
                                            placeholder='Enter your name' 
                                        />
                                    </div>
                                    
                                    <div className="relative">
                                        <input 
                                            onChange={handleChange} 
                                            value={paymentform.message} 
                                            name='message' 
                                            type="text" 
                                            className='w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600/50 text-white placeholder-gray-400 focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300' 
                                            placeholder='Enter your message' 
                                        />
                                    </div>

                                    <div className="relative">
                                        <input 
                                            onChange={handleChange} 
                                            value={paymentform.amount} 
                                            name="amount" 
                                            type="number" 
                                            className='w-full p-4 rounded-xl bg-gray-800/50 border border-gray-600/50 text-white placeholder-gray-400 focus:border-green-500/50 focus:ring-2 focus:ring-green-500/20 transition-all duration-300' 
                                            placeholder='Enter amount (₹)' 
                                        />
                                    </div>

                                    <button 
                                        onClick={() => pay(Number.parseInt(paymentform.amount) * 100)} 
                                        type="button" 
                                        className="w-full group relative px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 focus:ring-4 focus:outline-none focus:ring-green-300/50 font-semibold rounded-xl text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl shadow-lg disabled:from-gray-600 disabled:to-gray-700 disabled:cursor-not-allowed disabled:transform-none" 
                                        disabled={paymentform.name?.length < 3 || paymentform.message?.length < 4 || paymentform.amount?.length < 1}
                                    >
                                        <span className="relative z-10 flex items-center justify-center gap-2">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1"></path>
                                            </svg>
                                            Pay ₹{paymentform.amount || 0}
                                        </span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-400 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                                    </button>
                                </div>

                                {/* Quick Amount Buttons */}
                                <div className='mt-8'>
                                    <p className="text-gray-400 text-sm mb-4">Or choose a quick amount:</p>
                                    <div className='grid grid-cols-3 gap-3'>
                                        <button 
                                            className='group relative p-4 bg-gray-800/50 hover:bg-gray-700/50 rounded-xl border border-gray-600/50 hover:border-green-500/50 transition-all duration-300 transform hover:scale-105' 
                                            onClick={() => pay(1000)}
                                        >
                                            <span className="text-white font-semibold">₹10</span>
                                        </button>
                                        <button 
                                            className='group relative p-4 bg-gray-800/50 hover:bg-gray-700/50 rounded-xl border border-gray-600/50 hover:border-green-500/50 transition-all duration-300 transform hover:scale-105' 
                                            onClick={() => pay(2000)}
                                        >
                                            <span className="text-white font-semibold">₹20</span>
                                        </button>
                                        <button 
                                            className='group relative p-4 bg-gray-800/50 hover:bg-gray-700/50 rounded-xl border border-gray-600/50 hover:border-green-500/50 transition-all duration-300 transform hover:scale-105' 
                                            onClick={() => pay(3000)}
                                        >
                                            <span className="text-white font-semibold">₹30</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default PaymentPage