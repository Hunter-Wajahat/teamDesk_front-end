import React from "react";

function HOD_end() {
    return (
        <>
            <ul className="flex flex-col gap-4 font-semibold text-[17px] text-white">
                <a className="flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-white/10 hover:text-[#00fe5d] hover:translate-x-1 cursor-pointer">Pending Leavs</a>
                <a className="flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-white/10 hover:text-[#00fe5d] hover:translate-x-1 cursor-pointer">Approved Leaves</a>
                <a className="flex items-center gap-4 rounded-xl px-5 py-4 transition-all duration-300 hover:bg-white/10 hover:text-[#00fe5d] hover:translate-x-1 cursor-pointer">Declined Leaves</a>
            </ul>
        </>
    )
}

export default HOD_end