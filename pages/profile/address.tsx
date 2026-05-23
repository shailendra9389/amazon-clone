import ShippingPage from "@/components/checkoutPage/ShippingPage";
import Layout from "@/components/profile/layout/Layout";
import { useSession, signIn } from "next-auth/react";
import { useEffect, useState } from "react";

const mockAddresses = [
    {
        _id: "1",
        name: "Home",
        firstName: "John",
        lastName: "Doe",
        phone: "123-456-7890",
        phoneNumber: "123-456-7890",
        address: "123 Main Street",
        address1: "123 Main Street",
        address2: "",
        city: "New York",
        state: "NY",
        country: "United States",
        zip: "10001",
        zipCode: "10001",
        active: true
    },
    {
        _id: "2",
        name: "Work",
        firstName: "John",
        lastName: "Doe",
        phone: "987-654-3210",
        phoneNumber: "987-654-3210",
        address: "456 Business Ave",
        address1: "456 Business Ave",
        address2: "Suite 100",
        city: "New York",
        state: "NY",
        country: "United States",
        zip: "10002",
        zipCode: "10002",
        active: false
    }
];

const Address = () => {
    const { data: session } = useSession();
    const [addresses, setAddresses] = useState(mockAddresses);
    const [selectedAddress, setSelectedAddress] = useState(mockAddresses[0]);

    useEffect(() => {
        if (!session) {
            signIn();
        }
    }, [session]);

    const mockUser = {
        _id: "1",
        name: session?.user?.name || "Demo User",
        email: session?.user?.email || "demo@example.com"
    };

    return (
        <>
            <Layout user={mockUser} tab={0} title={`${mockUser.name}'s Address`}>
                <div className="text-center">
                    <h2 className="text-4xl font-bold mb-6">My Addresses</h2>
                </div>
                <ShippingPage 
                    user={mockUser} 
                    addresses={addresses} 
                    setAddresses={setAddresses} 
                    setSelectedAddress={setSelectedAddress}
                    profile={true}
                />
            </Layout>
        </>
    );
};

export default Address;
