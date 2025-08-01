import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import DashboardCard from '@/Components/DashboardCard';
import { Head } from '@inertiajs/react';

export default function Dashboard({ auth }) {
    const userDashboard = (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard
                    title="Profile Views"
                    value="1,234"
                    description="Last 30 days"
                    color="blue"
                />
                <DashboardCard
                    title="Active Projects"
                    value="12"
                    description="Currently active"
                    color="green"
                />
                <DashboardCard
                    title="Tasks Completed"
                    value="89"
                    description="This month"
                    color="yellow"
                />
                <DashboardCard
                    title="Team Members"
                    value="5"
                    description="Active members"
                    color="purple"
                />
            </div>

            <div className="mt-8 bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        <div className="border-l-4 border-blue-500 pl-4">
                            <p className="text-sm text-gray-600">Project "Dashboard UI" updated</p>
                            <p className="text-xs text-gray-400">2 hours ago</p>
                        </div>
                        <div className="border-l-4 border-green-500 pl-4">
                            <p className="text-sm text-gray-600">New task assigned: "Update user profiles"</p>
                            <p className="text-xs text-gray-400">5 hours ago</p>
                        </div>
                        <div className="border-l-4 border-yellow-500 pl-4">
                            <p className="text-sm text-gray-600">Meeting scheduled with design team</p>
                            <p className="text-xs text-gray-400">Yesterday</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );

    const adminDashboard = (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <DashboardCard
                    title="Total Users"
                    value="15,234"
                    description="+12% from last month"
                    color="blue"
                />
                <DashboardCard
                    title="Revenue"
                    value="$48,329"
                    description="+8% from last month"
                    color="green"
                />
                <DashboardCard
                    title="Active Projects"
                    value="142"
                    description="Across all teams"
                    color="yellow"
                />
                <DashboardCard
                    title="System Health"
                    value="98.5%"
                    description="All systems operational"
                    color="red"
                />
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">User Growth</h3>
                        <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                            <p className="text-gray-500">Chart placeholder - User growth over time</p>
                        </div>
                    </div>
                </div>

                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg">
                    <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Revenue Overview</h3>
                        <div className="h-64 flex items-center justify-center bg-gray-50 rounded">
                            <p className="text-gray-500">Chart placeholder - Revenue breakdown</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="mt-8 bg-white overflow-hidden shadow-sm sm:rounded-lg">
                <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent System Activity</h3>
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead>
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        User
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Action
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Time
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        John Doe
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        Created new project
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        2 minutes ago
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        Jane Smith
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        Updated user permissions
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        15 minutes ago
                                    </td>
                                </tr>
                                <tr>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                        Admin User
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        System backup completed
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                        1 hour ago
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    );

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex justify-between items-center">
                    <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                        {auth.user.role === 'admin' ? 'Admin Dashboard' : 'User Dashboard'}
                    </h2>
                    <span className="px-3 py-1 text-xs font-medium rounded-full bg-indigo-100 text-indigo-800">
                        {auth.user.role.toUpperCase()}
                    </span>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {auth.user.role === 'admin' ? adminDashboard : userDashboard}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}