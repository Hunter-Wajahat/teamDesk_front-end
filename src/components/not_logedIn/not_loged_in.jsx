
import React from "react";
import { LockKeyhole, LogIn } from "lucide-react";

const LoginRequired = () => {
  return (
    <div className="min-h-screen bg-[#F6F8F6] flex items-center justify-center px-4">

      <div className="bg-white border border-gray-200 shadow-sm rounded-2xl p-8 sm:p-10 max-w-md w-full text-center">

        <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <LockKeyhole size={30} className="text-[#365922]" />
        </div>

        <h1 className="text-2xl font-bold text-[#365922] mb-3">
          Login Required
        </h1>

        <p className="text-gray-500 text-sm leading-6 mb-8">
          You're not logged in. Please login to your account to continue
          and access this page.
        </p>

        {/* <a
          href="/login"
          className="w-full flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold py-3 rounded-lg transition-colors"
        >
          <LogIn size={19} />
          Login to Continue
        </a> */}

        <p className="text-xs text-gray-400 mt-6">
          TeamDesk Employee Management System
        </p>

      </div>

    </div>
  );
};

export default LoginRequired;
