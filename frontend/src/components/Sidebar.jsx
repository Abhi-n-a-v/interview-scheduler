import {  NavLink  } from "react-router-dom";
import{
    FaHome,
    FaUsers,
    FaCalendarAlt
} from "react-icons/fa"

function SideBar() {
    return(
       <div className="w-64 bg-slate-800 text-white min-h-screen shadow-lg">

        <div className="p-6 border-b border-slate-700">

            <h2 className="text-2xl font bold">
                Interview Scheduler
            </h2>

            <p className="tect-sm text-slate-400 mt-1">
                Recruitment Dashboard
            </p>

        </div>
        <nav className=" p-4 space-y-2">

            <NavLink
                to="/"
                end
                className={({isActive}) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                        isActive
                            ? "bg-blue-600 text-white"
                            : "text-slate-300 hover:bg-slate-700 hover:text-white"
                    }`
                }

            >
                <FaHome/>
                Dashboard
            
            </NavLink>

             <NavLink
               
                to="/candidates"
                end
                className={({isActive}) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                        isActive
                            ? "bg-blue-600 text-white"
                            : "text-slate-300 hover:bg-slate-700 hover:text-white"
                    }`
                }
            >
                <FaUsers/>
               Candidates
            
            </NavLink>

             <NavLink
                
                to="/interviews"
                end
                className={({isActive}) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                        isActive
                            ? "bg-blue-600 text-white"
                            : "text-slate-300 hover:bg-slate-700 hover:text-white"
                    }`
                }
            >
                <FaCalendarAlt/>
                Interviews
            
            </NavLink>

          

        </nav>

       </div>
    );
}

export default SideBar;