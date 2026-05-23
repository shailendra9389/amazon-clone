import Layout from "@/components/profile/layout/Layout";
import { useSession, signIn } from "next-auth/react";
import { useEffect } from "react";

const Profile = () => {
    const { data: session } = useSession();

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
            <Layout user={mockUser} tab={0} title={`${mockUser.name}'s Profile`}>
                <div className="text-center">
                    <h2 className="text-4xl font-bold mb-6">My Profile</h2>
                    <div className="py-10">
                        <p className="text-xl text-gray-600 mb-4">Welcome to your profile, {mockUser.name}!</p>
                        <p className="text-gray-500">Email: {mockUser.email}</p>
                    </div>
                </div>
            </Layout>
        </>
    );
};

export default Profile;
