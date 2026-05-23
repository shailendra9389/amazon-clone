import { ChevronRightIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import amazonLogoDark from "../../public/assets/images/amazon-dark.png";

const RegisterPage = ({ providers }: any) => {
    const [message, setMessage] = useState("");

    const handleDemoRegister = () => {
        setMessage("Demo mode: Please use the Sign In page with admin@gmail.com / admin@123");
    };

    return (
        <>
        <div className="flex flex-col mx-auto w-full px-4 sm:w-3/5 md:w-3/5 lg:w-2/5  pt-8 pb-16">
            <div className="mx-auto my-2">
                <Link href="/">
                    <Image
                        src={amazonLogoDark}
                        alt="amazon-logo"
                        className="object-contain w-28 md:w-48 pt-2"
                    />
                </Link>
            </div>
            <div className="flex flex-col p-4 my-4 bg-white rounded border space-y-4">
                <h3 className="text-xl font-bold">Sign Up</h3>
                
                <div className="bg-blue-50 border border-blue-200 rounded p-4">
                    <p className="text-blue-800">
                        <strong>Demo Mode Active</strong>
                    </p>
                    <p className="text-blue-700 mt-2">
                        Registration is disabled in demo mode. Please use the Sign In page with these credentials:
                    </p>
                    <div className="mt-3 p-3 bg-white rounded border">
                        <p><strong>Email:</strong> admin@gmail.com</p>
                        <p><strong>Password:</strong> admin@123</p>
                    </div>
                </div>

                <p className="text-xs my-2">
                    {"By continuing, you agree to Amazon's Conditions of Use and Privacy Notice."}
                </p>

                <div className="text-sm flex items-center pt-4">
                    <span className="text-black ml-1">
                        Already have an account?
                    </span>
                    <Link
                        className="flex items-center text-blue-500 hover:text-amazon-orange hover:underline ml-2"
                        href="/auth/signin"
                    >
                        Sign In
                        <ChevronRightIcon className="h-3 text-gray-500"/>
                    </Link>
                </div>
            </div>
        </div>
        </>
    );
};

export default RegisterPage;
