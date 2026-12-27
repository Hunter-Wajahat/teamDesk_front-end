import { Clock3, CheckCircle2, XCircle } from "lucide-react";
import { Link } from 'react-router'

function HOD_end() {
    return (
        <ul className="flex w-full flex-col gap-2 text-[15px] font-medium text-white">
            <li>
                <Link to="/pending_leaves" className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200"
                
                >
                    <Clock3 size={20} className="shrink-0" />
                    <span>Pending Leaves</span>
                </Link>
            </li>
            <li>
                <Link to="/approved_leaves" className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200">
                    <CheckCircle2 size={20} className="shrink-0" />
                    <span>Approved Leaves</span>
                </Link>
            </li>
            <li>
                <Link to="declined_leaves" className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 transition-all duration-200 hover:translate-x-1 hover:bg-white/10 hover:text-emerald-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200">
                    <XCircle size={20} className="shrink-0" />
                    <span>Declined Leaves</span>
                </Link>
            </li>
        </ul>
    )
}

export default HOD_end