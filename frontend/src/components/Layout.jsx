import SideBar from "./Sidebar";
import Navbar from "./Navbar";

function Layout({children}){
    return(
        <div className="min-h-screen bg-slate-100">
            <Navbar/>

            <div className="flex">
                <SideBar/>
                <main className="flex-1 p-8">
                    {children}
                </main>

            </div>

        </div>
    );
}

export default Layout;