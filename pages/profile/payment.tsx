import PaymentCheckout from "@/components/checkoutPage/payment/Payment";
import Layout from "@/components/profile/layout/Layout";
import { useSession, signIn } from "next-auth/react";
import { useEffect, useState } from "react";

const Payment = () => {
    const { data: session } = useSession();
    const [paymentMethod, setPaymentMethod] = useState("paypal");
    const [dbPM, setDbPM] = useState("paypal");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    useEffect(() => {
        if (!session) {
            signIn();
        }
    }, [session]);

    const handlePM = async () => {
        try {
            setError("");
            setSuccess("");
            setDbPM(paymentMethod);
            setSuccess("Payment method saved successfully!");
        } catch (error: any) {
            setError("Failed to save payment method.");
        }
    };

    const mockUser = {
        _id: "1",
        name: session?.user?.name || "Demo User",
        email: session?.user?.email || "demo@example.com"
    };

    return (
        <>
            <Layout
                user={mockUser}
                tab={0}
                title={`${mockUser.name}'s Payment Methods`}
            >
                <div className="text-center">
                    <h2 className="text-4xl font-bold mb-6">
                        My Payment Methods
                    </h2>
                </div>
                <PaymentCheckout
                    paymentMethod={paymentMethod}
                    setPaymentMethod={setPaymentMethod}
                    profile={true}
                />
                <button
                    disabled={!paymentMethod || paymentMethod == dbPM}
                    className={`mt-4 w-52 rounded-xl  text-white p-4 font-semibold text-2xl  ${
                        !paymentMethod || paymentMethod == dbPM
                            ? "cursor-not-allowed bg-slate-400"
                            : "cursor-pointer  bg-amazon-blue_light hover:bg-amazon-blue_dark hover:scale-95 transition"
                    }`}
                    onClick={() => handlePM()}
                >
                    Save
                </button>
                {error && <span className="text-red-500">{error}</span>}
                {success && <span className="text-green-500">{success}</span>}
            </Layout>
        </>
    );
};

export default Payment;
