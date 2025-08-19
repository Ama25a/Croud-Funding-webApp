
// import React from 'react'
// import PaymentPage from '../components/PaymentPage'

//  async function Page({ params }) {
//   const Params = await params; // this is the correct ways to pass the params to the component
//   return (
//     <>
//       <PaymentPage username={Params.username} />
//     </>
//   )
// }

// export default Page


import React from 'react'
import PaymentPage from '../components/PaymentPage'
import { notFound } from "next/navigation"
import connectDb from '@/db/connectDb'
import User from '@/models/User'
const Page = async ({ params }) => {
  const Params = await params; 
  // If the username is not present in the database, show a 404 page
  // const checkUser = async () => {
  //   await connectDb()
  //   let u = await User.findOne({ username: Params.username })
  //   if (!u) {
  //     return notFound()
  //   }
  // }
  // await checkUser()

  return (
    <>
      <PaymentPage username={Params.username} />
    </>
  )
}

export default Page
 
export async function generateMetadata({ params }) {
  const Params = await params; 
  return {
    title: `Support ${Params.username} - Get Me A Chai`,
  }
}