import { useState } from "react";

const MainSwiper = ({ images, activeImg }: any) => {
    const [active, setActive] = useState(0);
    const safeImages = images || [];
    
    const getImageUrl = (img: any) => {
        if (typeof img === 'string') return img;
        return img?.url || "https://picsum.photos/50/50?random=99";
    };

    return (
        <div className="flex flex-col md:col-span-3 md:flex-row-reverse px-2">
            <div className="flex-grow relative">
                <img
                    src={activeImg || getImageUrl(safeImages[active])}
                    alt={getImageUrl(safeImages[active])}
                    width={400}
                    height={400}
                    className="object-cover"
                />
            </div>
            <div className="flex max-md:mt-2 md:mr-2 md:flex-col gap-2">
                {safeImages.map((img: any, i: number) => (
                    <div
                        key={getImageUrl(img) || i}
                        className={`cursor-pointer gap-2 relative w-10 ${
                            i === active &&
                            "outline outline-1 outline-offset-2 outline-slate-600 rounded"
                        }`}
                        onMouseOver={() => setActive(i)}
                    >
                        <img 
                            className="rounded" 
                            width={50} 
                            height={50} 
                            src={getImageUrl(img)} 
                            alt={getImageUrl(img)} 
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MainSwiper;
