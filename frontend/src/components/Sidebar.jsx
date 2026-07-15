import {  Link  } from "react-router-dom";
import{
    FaHome,
    FaUsers,
    FaCalendarAlt
} from "react-icons/fa"

function SideBar() {
    return(
       <div className="w-64 bg-slate-900 text-white min-h-screen p-6">

        <h2 className="text-xl font-bold mb-8">
            Menu
        </h2>
        <nav className="space-y-5">

            <Link
                className="flex items-center gap-3 hover:text-blue-400"
                to="/"
            >
                <FaHome/>
                Dashboard
            
            </Link>

             <Link
                className="flex items-center gap-3 hover:text-blue-400"
                to="/candidates"
            >
                <FaUsers/>
               Candidates
            
            </Link>

             <Link
                className="flex items-center gap-3 hover:text-blue-400"
                to="/interviews"
            >
                <FaCalendarAlt/>
                Interviews
            
            </Link>

          

        </nav>

       </div>
    );
}

export default SideBar;