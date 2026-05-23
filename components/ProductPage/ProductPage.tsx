import Link from "next/link";
import { useState } from "react";
import AccoridanProduct from "./AccoridanProduct";
import BreadCrumb from "./BreadCrumb";
import Infos from "./Infos";
import InfosShipping from "./InfosShipping";
import MainSwiper from "./MainSwiper";
import Reviews from "./reviews/Reviews";
import SimilarSwiper from "./SimilarSwiper";

const ProductPage = ({ product }: any) => {
    const defaultImage = product.subProducts?.[0]?.images?.[0]?.url || 
                         product.images?.[0]?.url || 
                         "https://picsum.photos/400/400?random=99";
    const [activeImg, setActiveImg] = useState(defaultImage);
    // console.log("active: ", activeImg);

    return (
        <div className="w-full bg-white h-auto px-3 mb-6 md:px-2">
            <BreadCrumb
                category={product.category}
                subCategories={product.subCategories}
            />
            <div className="grid grid-row-8 md:grid-cols-8 gap-4">
                <MainSwiper images={product.subProducts?.map((p: any) => p.images[0]) || product.images || []} activeImg={activeImg} />
                <Infos product={product} setActiveImg={setActiveImg} />
                <InfosShipping product={product} />
            </div>

            <div className="mt-2 mx-auto w-full md:w-4/5 p-2 border rounded-lg">
                <SimilarSwiper />
            </div>
            <Reviews product={product} />
        </div>
    );
};

export default ProductPage;
