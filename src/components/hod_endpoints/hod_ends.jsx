import { Clock3, CheckCircle2, XCircle } from "lucide-react";

function HOD_end() {
    return (
        <ul className="flex w-full flex-col gap-2 text-[15px] font-medium text-white">
            <li>
                <a href="/pending_leaves" className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                
                >
                    <Clock3 size={20} className="shrink-0" />
                    <span>Pending Leaves</span>
                </a>
            </li>
            <li>
                <a href="/approved_leaves" className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200">
                    <CheckCircle2 size={20} className="shrink-0" />
                    <span>Approved Leaves</span>
                </a>
            </li>
            <li>
                <a className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200">
                    <XCircle size={20} className="shrink-0" />
                    <span>Declined Leaves</span>
                </a>
            </li>
        </ul>
    )
}

export default HOD_end