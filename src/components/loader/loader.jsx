
import React from "react";
import { LoaderCircle } from "lucide-react";

const Loading = () => {
  return (
    <div className="min-h-screen bg-[#F6F8F6] flex items-center justify-center px-4">

      <div className="text-center">

        <div className="w-14 h-14 rounded-full border-4 border-[#365922]/20 border-t-[#16A34A] animate-spin mx-auto mb-5"></div>

        <h2 className="text-lg font-semibold text-[#365922]">
          Loading TeamDesk
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          Please wait while we prepare everything for you.
        </p>

      </div>

    </div>
  );
};

export default Loading;
