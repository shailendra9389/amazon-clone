import Layout from "@/components/profile/layout/Layout";
import Link from "next/link";
import { useSession, signIn } from "next-auth/react";
import { useEffect } from "react";

const mockRecentlyViewed = [
    {
        _id: "1",
        name: "Kids Sneakers",
        slug: "kids-sneakers",
        price: 49.99,
        image: "https://tse2.mm.bing.net/th/id/OIP.xAHbwtWvGzeKfaSjFxKDrQHaFj?pid=Api&P=0&h=180",
        brand: "Adidas",
        viewedAt: new Date(Date.now() - 1 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: "2",
        name: "Basketball Shoes",
        slug: "basketball-shoes",
        price: 159.99,
        image: "https://tse2.mm.bing.net/th/id/OIP.otq-Wrjjhmmx_JqyCpCP-AHaHa?pid=Api&P=0&h=180",
        brand: "Nike",
        viewedAt: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString()
    },
    {
        _id: "3",
        name: "Skincare Essentials",
        slug: "skincare-essentials",
        price: 59.99,
        image: "https://i.pinimg.com/originals/32/6e/75/326e757cad51be365e46f941b56a6f82.jpg",
        brand: "The Ordinary",
        viewedAt: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    }
];

const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 60) return `${diffMins} minute${diffMins !== 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours !== 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays !== 1 ? 's' : ''} ago`;
    return date.toLocaleDateString();
};

const Recent = () => {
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
            <Layout user={mockUser} tab={0} title={`${mockUser.name}'s Recently Viewed`}>
                <div className="text-center">
                    <h2 className="text-4xl font-bold mb-6">Recently Viewed</h2>
                    
                    {mockRecentlyViewed.length === 0 ? (
                        <div className="py-10">
                            <p className="text-xl text-gray-600 mb-4">You haven&apos;t viewed any products yet!</p>
                            <Link href="/" className="inline-block mt-4 px-6 py-2 bg-gradient-to-r from-amazon-orange to-yellow-300 text-amazon-blue_dark font-semibold rounded-full hover:scale-95 transition">
                                Shop Now
                            </Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
                            {mockRecentlyViewed.map((product: any) => (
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
                                        <p className="text-xl font-bold text-amazon-orange mb-2">${product.price}</p>
                                        <p className="text-xs text-gray-400">{formatDate(product.viewedAt)}</p>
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

export default Recent;
