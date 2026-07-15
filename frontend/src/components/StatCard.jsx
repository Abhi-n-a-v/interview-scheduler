function StatCard({ title, value, icon }) {
    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 hover:shadow-md transition">

            <div className="flex items-center justify-between">

                <div>

                    <h3 className="text-sm font-medium text-gray-500">
                        {title}
                    </h3>

                    <h1 className="text-3xl font-bold text-gray-800 mt-2">
                        {value}
                    </h1>

                </div>

                <div className="text-blue-600 text-3xl">
                    {icon}
                </div>

            </div>

        </div>
    );
}

export default StatCard;