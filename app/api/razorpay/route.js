import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import { Razorpay } from "razorpay";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDb";

export async function POST(req) {
    await connectDB();
    let body = await req.formData();
    body = Object.fromEntries(body);

    // check if razorpayOrderId is present on server side

    let p = await Payment.findOne({oid: body.razorpay_order_id})
    if(!p){
        return NextResponse.json({success: false, message: "Order Id not Found"});
    }

    // check if payment is verified

    let xx = validatePaymentVerification({
        order_id: body.razorpay_order_id,
         payment_id: body.razorpay_payment_id},
          body.razorpay_signature, 
          process.env.NEXT_PUBLIC_RAZORPAY_KEY_SECRET)


    if(xx){
        try {
            const updatePayment = await Payment.findOneAndUpdate(
                {oid: body.razorpay_order_id}, 
                {$set: {done: true}}, 
                {new: true}
            )
            
            if (!updatePayment) {
                console.error('Payment update failed: No document found');
                return NextResponse.json({success: false, message: "Payment update failed"});
            }
            
            return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${updatePayment.to_user}?paymentdone=true`)
        } catch (error) {
            console.error('Payment update error:', error);
            return NextResponse.json({success: false, message: "Payment update failed"});
        }
    }
    else{
        return NextResponse.json({success: false, message: "Payment Failed"})
    }
}