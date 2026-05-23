import Layout from "@/components/profile/layout/Layout";
import Link from "next/link";
import { useSession, signIn } from "next-auth/react";
import { useEffect } from "react";

const mockWishlist = [
    {
        _id: "1",
        name: "Premium Running Shoes",
        slug: "premium-running-shoes",
        price: 129.99,
        image: "https://cdn.pixabay.com/photo/2014/06/18/18/42/running-shoe-371625_1280.jpg",
        brand: "Nike"
    },
    {
        _id: "2",
        name: "Women's Cotton T-Shirt",
        slug: "womens-cotton-tshirt",
        price: 29.99,
        image: "https://tse1.mm.bing.net/th/id/OIP._QNccM4Z4LcyheQzDrRXzAHaHa?pid=Api&P=0&h=180",
        brand: "Zara"
    },
    {
        _id: "3",
        name: "Luxury Lipstick Set",
        slug: "luxury-lipstick-set",
        price: 39.99,
        image: "https://i.pinimg.com/736x/b2/fb/74/b2fb74d9c9a74155aa33d273562f221c.jpg",
        brand: "MAC"
    }
];

const Wishlist = () => {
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
            <Layout user={mockUser} tab={0} title={`${mockUser.name}'s Wishlist`}>
                <div className="text-center">
                    <h2 className="text-4xl font-bold mb-6">My Wishlist</h2>
                    
                    {mockWishlist.length === 0 ? (
                        <div className="py-10">
                            <p className="text-xl text-gray-600 mb-4">Your wishlist is empty!</p>
                            <Link href="/" className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-amazon-orange to-yellow-300 text-amazon-blue_dark font-semibold rounded-full hover:scale-95 transition">
                                Shop Now
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                            {mockWishlist.map((product: any) => (
                                <div key={product._id} className="bg-white border rounded-xl p-4 hover:shadow-lg transition">
                                    <Link href={`/product/${product.slug}`}>
                                        <div className="relative h-48 mb-4">
                                            <img
                                                src={product.image}
                                                alt={product.name}
                                                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                                                className="rounded"
                                            />
                                        </div>
                                        <h3 className="font-semibold text-lg mb-2 truncate">{product.name}</h3>
                                        <p className="text-gray-500 text-sm mb-2">{product.brand}</p>
                                        <p className="text-xl font-bold text-amazon-orange">${product.price}</p>
                                    </Link>
                                    <button className="mt-4 w-full py-2 bg-amazon-orange text-amazon-blue_dark font-semibold rounded hover:opacity-90 transition">
                                        Add to Cart
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </Layout>
        </>
    );
};

export default Wishlist;
