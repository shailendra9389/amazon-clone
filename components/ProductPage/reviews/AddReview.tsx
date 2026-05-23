import DialogModal from "@/components/dialogModal";
import { useAppDispatch } from "@/redux/hooks";
import { showDialog } from "@/redux/slices/DialogSlice";
import { Rating } from "@mui/material";
import { useState } from "react";
import ImagesReview from "./Images";
import Select from "./Select";
import { useSession } from "next-auth/react";

let fits = ["Small", "True to size", "Large"];

const AddReview = ({ product, setReviews }: any) => {
    const { data: session } = useSession();
    const dispatch = useAppDispatch();
    const [loading, setLoading] = useState(false);
    const [size, setSize] = useState("");
    const [style, setStyle] = useState("");
    const [fit, setFit] = useState("");
    const [review, setReview] = useState("");
    const [rating, setRating] = useState(0);
    const [images, setImages] = useState([]);

    const handleSubmit = async () => {
        setLoading(true);
        let msgs = [];
        if (!size) {
            msgs.push({
                msg: "Please select a size!",
                type: "error",
            });
        }
        if (!style) {
            msgs.push({
                msg: "Please select a style!",
                type: "error",
            });
        }
        if (!fit) {
            msgs.push({
                msg: "Please select a Fit!",
                type: "error",
            });
        }
        if (rating < 0.4) {
            msgs.push({
                msg: "Please select a rating!",
                type: "error",
            });
        }
        if (!review) {
            msgs.push({
                msg: "Please add a review!",
                type: "error",
            });
        }
        if (msgs.length > 0) {
            dispatch(
                showDialog({
                    header: "Adding review error!",
                    msgs,
                })
            );
            setLoading(false);
            return;
        }
        try {
            const newReview = {
                _id: Date.now().toString(),
                reviewBy: {
                    _id: Date.now().toString(),
                    name: session?.user?.name || session?.user?.email || "User",
                    email: session?.user?.email || "user@example.com",
                    image: "https://picsum.photos/55/55?random=" + Date.now()
                },
                rating: rating,
                review: review,
                size: size,
                style: style,
                fit: fit,
                images: images,
                likes: [],
                createdAt: new Date().toISOString()
            };

            setReviews((prevReviews: any[]) => [newReview, ...prevReviews]);
            
            dispatch(
                showDialog({
                    header: "Adding review Successfully!",
                    msgs: [{
                        msg: "Adding review Successfully.",
                        type: "success",
                    }],
                })
            );
            setSize("");
            setStyle("");
            setFit("");
            setRating(0);
            setImages([]);
            setReview("");
        } catch (error) {
            console.error("Error submitting review:", error);
            dispatch(
                showDialog({
                    header: "Adding review error!",
                    msgs: [{
                        msg: "Failed to add review. Please try again.",
                        type: "error",
                    }],
                })
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col">
            <DialogModal />
            <div className="flex flex-wrap max-md:space-y-4 mt-2">
                <Select
                    property={size}
                    text="size"
                    data={(product.allSizes || []).filter(
                        (item: any) => item.size !== size
                    )}
                    handleChange={setSize}
                />
                <Select
                    property={style}
                    text="style"
                    data={(product.colors || []).filter((item: any) => item !== style)}
                    handleChange={setStyle}
                />
                <Select
                    property={fit}
                    text="fit"
                    data={fits.filter((item: any) => item !== fit)}
                    handleChange={setFit}
                />
            </div>
            <ImagesReview images={images} setImages={setImages} />
            <textarea
                className="mt-4 p-3 w-full rounded-md bg-white h-[200px] border border-slate-200 outline-none resize-none"
                name="review"
                value={review}
                onChange={(e) => setReview(e.target.value)}
                placeholder="Write you review here..."
            ></textarea>
            <div className="flex flex-col md:flex-row items-center md:space-x-10">
                <Rating
                    className="mt-4"
                    name="half-rating-read"
                    defaultValue={0}
                    value={rating}
                    precision={0.5}
                    onChange={(_: any, newValue: number | null) => {
                        if (newValue !== null) {
                            setRating(newValue);
                        }
                    }}
                    style={{ color: "#FACF19", fontSize: "3rem" }}
                />
                <button
                    disabled={loading}
                    onClick={() => handleSubmit()}
                    className={`w-full mt-4  p-3  font-semibold rounded-md transition-all ${loading ? 'bg-gradient-to-r from-amazon-blue_light to-slate-400 text-white cursor-not-allowed' : 'bg-gradient-to-r from-amazon-orange to-yellow-300 text-amazon-blue_dark hover:scale-95'}`}
                >
                     {loading ? 'loading ...' : 'Submit Review'}
                </button>
            </div>
        </div>
    );
};

export default AddReview;
