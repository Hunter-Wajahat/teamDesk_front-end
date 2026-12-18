
import React from "react";
import { AlertTriangle, RefreshCw } from "lucide-react";

const ErrorScreen = () => {
  return (
    <div className="min-h-screen bg-[#F6F8F6] flex items-center justify-center px-4">

      <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-8 sm:p-10 max-w-md w-full text-center">

        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle size={30} className="text-[#DC2626]" />
        </div>

        <h1 className="text-2xl font-bold text-[#365922] mb-3">
          Something Went Wrong
        </h1>

        <p className="text-gray-500 text-sm leading-6 mb-8">
          We're experiencing a technical issue right now. Please try again
          later. We apologize for the inconvenience.
        </p>

        <button
          className="w-full flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold py-3 rounded-lg transition-colors"
        >
          <RefreshCw size={18} />
          Try Again
        </button>

        <p className="text-xs text-gray-400 mt-6">
          TeamDesk Employee Management System
        </p>

      </div>

    </div>
  );
};

export default ErrorScreen;
