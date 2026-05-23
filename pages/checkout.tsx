import { useEffect, useState } from "react";
import { useRouter } from "next/router";

import Header from "@/components/Header/Header";
import MenuSideBar from "@/components/Header/MenuSidebar";
import ShippingPage from "@/components/checkoutPage/ShippingPage";
import Product from "@/components/checkoutPage/product/Product";
import Payment from "@/components/checkoutPage/payment/Payment";
import Summary from "@/components/checkoutPage/Summary/Summary";
import DotLoaderSpinner from "@/components/loaders/dotLoader/DotLoaderSpinner";
import { useAppSelector } from "@/redux/hooks";
import { useSession } from "next-auth/react";

const mockUser = {
    _id: "1",
    name: "Demo User",
    email: "demo@example.com",
    address: [
        {
            _id: "1",
            name: "Home",
            address: "123 Main Street",
            city: "New York",
            state: "NY",
            zip: "10001",
            country: "United States",
            phone: "123-456-7890",
            active: true
        }
    ]
};

const Checkout = () => {
    const { cart } = useAppSelector((state: any) => ({ ...state }));
    const { data: session } = useSession();
    const router = useRouter();
    
    const [addresses, setAddresses] = useState(mockUser.address);
    const [paymentMethod, setPaymentMethod] = useState("paypal");
    const [totalAfterDiscount, setTotalAfterDiscount] = useState("");
    const [selectedAddress, setSelectedAddress] = useState(mockUser.address[0]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (cart.cartItems.length === 0) {
            router.push("/cart");
        }
    }, [cart.cartItems, router]);

    useEffect(() => {
        let check = addresses.find((address: any) => address.active == true);
        if (check) {
            setSelectedAddress(check);
        } else {
            setSelectedAddress("");
        }
    }, [addresses]);

    return (
        <>
            {loading && <DotLoaderSpinner loading={loading} />}
            <Header />
            <main className="grid grid-cols-3 md:px-10 mb-10 py-4 gap-8 ">
                <section className="col-span-2">
                    <ShippingPage
                        user={mockUser}
                        addresses={addresses}
                        setAddresses={setAddresses}
                        setSelectedAddress={setSelectedAddress}
                    />
                    <Product cart={cart} />
                </section>

                <section className="col-span-1">
                    <Payment
                        paymentMethod={paymentMethod}
                        setPaymentMethod={setPaymentMethod}
                    />
                    <Summary
                        selectedAddress={selectedAddress}
                        user={mockUser}
                        cart={cart}
                        paymentMethod={paymentMethod}
                        totalAfterDiscount={totalAfterDiscount}
                        setTotalAfterDiscount={setTotalAfterDiscount}
                        setLoading={setLoading}
                    />
                </section>
            </main>
            <MenuSideBar />
        </>
    );
};

export default Checkout;
