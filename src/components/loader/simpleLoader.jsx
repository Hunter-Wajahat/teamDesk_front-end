
import React from "react";
import { LoaderCircle } from "lucide-react";

const SimpleLoading = () => {
    return (
        <div className="h-[60vh] flex items-center justify-center px-4">

            <div className="text-center">

                <div className="w-14 h-14 rounded-full border-4 border-[#365922]/20 border-t-[#16A34A] animate-spin mx-auto mb-5"></div>

            </div>

        </div>
    );
};

export default SimpleLoading;
