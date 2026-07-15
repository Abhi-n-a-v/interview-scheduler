function StatCard({title,value}){
    return(
       <div className="bg-white rounded-xl shadow p-6">

        <h3 className="text-gray-500 text-sm uppercase tracking-wide">

            {title}

        </h3>

        <h1 className="text-4xl font-bold mt-3">
            {value}
        </h1>

       </div>
    );
}

export default StatCard