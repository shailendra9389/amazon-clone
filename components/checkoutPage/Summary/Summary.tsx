import { Form, Formik } from "formik";
import { useState } from "react";
import * as Yup from "yup";
import ShippingInput from "../ShippingInput";
import Router from "next/router";
import { useAppDispatch } from "@/redux/hooks";
import { emptyCart } from "@/redux/slices/CartSlice";
import { addOrder } from "@/redux/slices/OrderSlice";

const Summary = ({
    selectedAddress,
    user,
    cart,
    paymentMethod,
    totalAfterDiscount,
    setTotalAfterDiscount,
    setLoading
}: any) => {
    const dispatch = useAppDispatch();
    const [coupon, setCoupon] = useState("");
    const [discount, setDiscount] = useState("");
    const [error, setError] = useState("");
    const [order_error, setOrder_Error] = useState("");
    const [emailSent, setEmailSent] = useState(false);

    const validate = Yup.object({
        coupon: Yup.string()
            .required("Please enter a coupon first!")
            .min(3, "Coupon code must Between 3 and 10 character")
            .max(10, "Coupon code must Between 3 and 10 character"),
    });

    const calculateCartTotal = () => {
        return cart.cartItems.reduce(
            (total: number, product: any) => total + (product.price || 0) * product.qty,
            0
        ).toFixed(2);
    };

    const normalizeImageUrl = (value: any) => {
        if (!value) return "https://via.placeholder.com/150";
        if (typeof value === "string") return value;
        if (typeof value === "object") {
            if (typeof value.url === "string") return value.url;
            if (typeof value.secure_url === "string") return value.secure_url;
            if (typeof value.src === "string") return value.src;
        }
        return "https://via.placeholder.com/150";
    };

    const applyCouponHandler = async () => {
        setLoading(true);
        setTimeout(() => {
            setError("Coupons are disabled in demo mode.");
            setDiscount("");
            setTotalAfterDiscount("");
            setLoading(false);
        }, 500);
    };

    const placeOrderHandler = async () => {
        try {
            setLoading(true);
            if (paymentMethod == "") {
                setOrder_Error("please choose a payment method.");
                setLoading(false);
                return;
            } else if (!selectedAddress) {
                setOrder_Error("please choose a shipping address.");
                setLoading(false);
                return;
            }
            
            // Simulate order placement
            const mockOrderId = "ORD-" + Date.now().toString().slice(-8);
            const total = calculateCartTotal();
            const userEmail = user?.email || "demo@example.com";
            
            console.log("📧 Preparing to send email to:", userEmail);
            console.log("📧 Order ID:", mockOrderId);
            console.log("📧 Total:", total);
            
            let emailSentSuccess = false;
            
            try {
                // Send order confirmation email
                console.log("📧 Calling email API...");
                const response = await fetch("/api/order/send-confirmation-email", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email: userEmail,
                        orderId: mockOrderId,
                        total: total,
                        products: cart.cartItems,
                        shippingAddress: selectedAddress
                    })
                });
                
                console.log("📧 Email API response status:", response.status);
                
                if (response.ok) {
                    const data = await response.json();
                    console.log("📧 Email API response:", data);
                    emailSentSuccess = true;
                } else {
                    console.error("❌ Email API failed:", response.status);
                }
            } catch (emailError) {
                console.error("❌ Email error:", emailError);
            }
            
            setTimeout(() => {
                setLoading(false);
                
                console.log("🛒 Cart items:", cart.cartItems);
                
                const orderProducts = cart.cartItems.map((item: any) => {
                    let productImage = "https://via.placeholder.com/150";
                    
                    if (item.images && item.images.length > 0) {
                        productImage = normalizeImageUrl(item.images[0]);
                    } else if (item.image) {
                        productImage = normalizeImageUrl(item.image);
                    } else if (item.color?.image) {
                        productImage = normalizeImageUrl(item.color.image);
                    }
                    
                    console.log("📷 Product:", item.name, "Image:", productImage);
                    
                    return {
                        _id: item._id,
                        name: item.name,
                        image: productImage
                    };
                });
                
                const newOrder = {
                    _id: mockOrderId,
                    products: orderProducts,
                    paymentMethod: paymentMethod,
                    total: total,
                    isPaid: true,
                    status: "Processing",
                    createdAt: new Date().toISOString()
                };
                
                console.log("📦 Adding order to Redux:", newOrder);
                dispatch(addOrder(newOrder));

                console.log("🔄 Redirecting to order confirmation...");
                Router.push({
                    pathname: "/order-confirmation",
                    query: {
                        orderId: mockOrderId,
                        total: total,
                        email: userEmail,
                        emailSent: emailSentSuccess
                    }
                }).then(() => {
                    console.log("✅ Redirected successfully!");
                }).catch((err) => {
                    console.error("❌ Redirect failed:", err);
                }).finally(() => {
                    dispatch(emptyCart());
                });
            }, 1500);
        } catch (error: any) {
            setLoading(false);
            setOrder_Error("Failed to place order. Please try again.");
        }
    };

    return (
        <div className="mt-3">
            <h3 className=" pb-2 mb-4 border-b border-b-2  text-xl font-semibold">
                Order Summary
            </h3>
            <div>
                <Formik
                    enableReinitialize
                    initialValues={{ coupon }}
                    validationSchema={validate}
                    onSubmit={() => {
                        applyCouponHandler();
                    }}
                >
                    {(formik) => (
                        <Form>
                            <ShippingInput
                                name="coupon"
                                placeholder="*Coupon"
                                onChange={(e: any) => setCoupon(e.target.value)}
                            />
                            {error && (
                                <span className="text-red-500 mx-3 mt-2">
                                    {error}
                                </span>
                            )}
                            <button
                                type="submit"
                                className={`mx-3 cursor-pointer text-amazon-blue_dark font-semibold bg-gradient-to-r hover:from-amazon-orange hover:to-yellow-300 hover:text-amazon-blue_dark  text-slate-100 hover:bg-gradient-to-r from-amazon-blue_light to-slate-500 w-full my-6 p-2 rounded-full transition duration-300`}
                            >
                                Apply
                            </button>

                            <div className="mx-3 flex flex-col">
                                <span>
                                    Total: <b>{calculateCartTotal()}$</b>
                                </span>
                                {discount && (
                                    <span className="bg-green-600 p-2 my-2 text-white rounded-xl">
                                        Coupon applided: <b>-{discount}%</b>
                                    </span>
                                )}
                                {totalAfterDiscount &&
                                    totalAfterDiscount < parseFloat(calculateCartTotal()) &&
                                    totalAfterDiscount != "" && (
                                        <span>
                                            New Price:{" "}
                                            <b>{totalAfterDiscount}$</b>
                                        </span>
                                    )}
                            </div>
                        </Form>
                    )}
                </Formik>
            </div>
            <button
                className={`mx-3 cursor-pointer text-amazon-blue_dark font-semibold bg-gradient-to-r from-amazon-orange to-yellow-300 text-amazon-blue_dark  hover:text-slate-100 hover:from-amazon-blue_light hover:to-slate-400 w-full my-6 p-4 rounded-full transition duration-300`}
                onClick={() => placeOrderHandler()}
            >
                Place Order
            </button>
            {order_error && (
                <span className="mx-3 text-red-500 mt-2">{order_error}</span>
            )}
        </div>
    );
};

export default Summary;
