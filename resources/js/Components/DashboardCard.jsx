export default function DashboardCard({ title, value, description, icon, color = 'blue' }) {
    const colorClasses = {
        blue: 'bg-blue-500',
        green: 'bg-green-500',
        yellow: 'bg-yellow-500',
        red: 'bg-red-500',
        purple: 'bg-purple-500',
        indigo: 'bg-indigo-500',
    };

    return (
        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
            <div className="p-6">
                <div className="flex items-center">
                    <div className={`${colorClasses[color]} p-3 rounded-lg text-white`}>
                        {icon || (
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                        )}
                    </div>
                    <div className="ml-4">
                        <h3 className="text-lg font-semibold text-gray-700">{title}</h3>
                        <p className="text-2xl font-bold text-gray-900">{value}</p>
                        {description && <p className="text-sm text-gray-500">{description}</p>}
                    </div>
                </div>
            </div>
        </div>
    );
}