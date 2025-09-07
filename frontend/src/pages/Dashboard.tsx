import Layout from "../components/Layout";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Legend } from "recharts";

export default function Dashboard() {
  // Sample Data
  const summary = {
    totalStudents: 1247,
    totalTeachers: 45,
    totalClasses: 28,
    examsScheduled: 12,
    feesPending: 156,
    newAdmissions: 23
  };

  const genderData = [
    { name: "Male", value: 652, percentage: 52.3 },
    { name: "Female", value: 595, percentage: 47.7 }
  ];

  const classDistribution = [
    { name: "1st", students: 145 },
    { name: "2nd", students: 138 },
    { name: "3rd", students: 142 },
    { name: "4th", students: 135 },
    { name: "5th", students: 128 },
    { name: "6th", students: 125 },
    { name: "7th", students: 118 },
    { name: "8th", students: 115 },
    { name: "9th", students: 110 },
    { name: "10th", students: 131 }
  ];

  const monthlyAdmissions = [
    { month: "Jan", admissions: 45 },
    { month: "Feb", admissions: 32 },
    { month: "Mar", admissions: 28 },
    { month: "Apr", admissions: 15 },
    { month: "May", admissions: 8 },
    { month: "Jun", admissions: 52 },
    { month: "Jul", admissions: 38 },
    { month: "Aug", admissions: 23 }
  ];

  const recentAdmissions = [
    { id: "ADM001", name: "Aarav Sharma", class: "10th A", date: "2025-09-07", status: "Confirmed" },
    { id: "ADM002", name: "Priya Patel", class: "9th B", date: "2025-09-06", status: "Pending" },
    { id: "ADM003", name: "Rohit Kumar", class: "8th A", date: "2025-09-05", status: "Confirmed" },
    { id: "ADM004", name: "Ananya Singh", class: "7th C", date: "2025-09-04", status: "Under Review" },
    { id: "ADM005", name: "Vikram Yadav", class: "6th B", date: "2025-09-03", status: "Confirmed" }
  ];

  const COLORS = ["#3B82F6", "#F59E0B", "#EF4444", "#10B981"];

  const summaryCards = [
    {
      title: "Total Students",
      value: summary.totalStudents,
      icon: "👥",
      color: "bg-blue-500",
      change: "+8.5%",
      changeType: "positive"
    },
    {
      title: "Teachers",
      value: summary.totalTeachers,
      icon: "👨‍🏫",
      color: "bg-green-500",
      change: "+2.1%",
      changeType: "positive"
    },
    {
      title: "Classes",
      value: summary.totalClasses,
      icon: "🏫",
      color: "bg-purple-500",
      change: "0%",
      changeType: "neutral"
    },
    {
      title: "Scheduled Exams",
      value: summary.examsScheduled,
      icon: "📝",
      color: "bg-orange-500",
      change: "+20%",
      changeType: "positive"
    },
    {
      title: "Pending Fees",
      value: summary.feesPending,
      icon: "💰",
      color: "bg-red-500",
      change: "-5.2%",
      changeType: "negative"
    },
    {
      title: "New Admissions",
      value: summary.newAdmissions,
      icon: "📋",
      color: "bg-indigo-500",
      change: "+15.3%",
      changeType: "positive"
    }
  ];

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      "Confirmed": "bg-green-100 text-green-800",
      "Pending": "bg-yellow-100 text-yellow-800",
      "Under Review": "bg-blue-100 text-blue-800"
    };
    return statusStyles[status as keyof typeof statusStyles] || "bg-gray-100 text-gray-800";
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600">
              Welcome back! Here's what's happening at your school today.
            </p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200">
              Generate Report
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200">
              Export Data
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {summaryCards.map((card, index) => (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow duration-200">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-600 mb-1">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-900">{card.value.toLocaleString()}</p>
                  <div className="flex items-center mt-2">
                    <span className={`text-xs font-medium ${
                      card.changeType === 'positive' ? 'text-green-600' : 
                      card.changeType === 'negative' ? 'text-red-600' : 'text-gray-600'
                    }`}>
                      {card.change}
                    </span>
                    <span className="text-xs text-gray-500 ml-1">from last month</span>
                  </div>
                </div>
                <div className={`w-12 h-12 ${card.color} rounded-lg flex items-center justify-center text-white text-xl`}>
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Gender Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Student Gender Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie 
                  data={genderData} 
                  dataKey="value" 
                  nameKey="name" 
                  cx="50%" 
                  cy="50%" 
                  outerRadius={80}
                  innerRadius={40}
                >
                  {genderData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value, name) => [`${value} students`, name]} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-4 text-center">
              {genderData.map((item, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600">{item.name}</p>
                  <p className="text-lg font-semibold">{item.value}</p>
                  <p className="text-xs text-gray-500">{item.percentage}%</p>
                </div>
              ))}
            </div>
          </div>

          {/* Class Distribution */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Students by Class</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={classDistribution} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} students`, "Count"]} />
                <Bar dataKey="students" fill="#3B82F6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Monthly Admissions Trend */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Admissions Trend</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={monthlyAdmissions} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value} admissions`, "Count"]} />
                <Bar dataKey="admissions" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Admissions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Recent Admissions</h3>
              <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                View All
              </button>
            </div>
            
            <div className="space-y-3">
              {recentAdmissions.map((admission) => (
                <div key={admission.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold text-sm">
                        {admission.name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{admission.name}</p>
                      <div className="flex items-center space-x-2 text-sm text-gray-500">
                        <span>{admission.class}</span>
                        <span>•</span>
                        <span>{admission.date}</span>
                      </div>
                    </div>
                  </div>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusBadge(admission.status)}`}>
                    {admission.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-4">
              <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors duration-200 group">
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">👤</div>
                <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600">Add Student</p>
              </button>
              <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors duration-200 group">
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">📅</div>
                <p className="text-sm font-medium text-gray-700 group-hover:text-green-600">Mark Attendance</p>
              </button>
              <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors duration-200 group">
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">📝</div>
                <p className="text-sm font-medium text-gray-700 group-hover:text-purple-600">Schedule Exam</p>
              </button>
              <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors duration-200 group">
                <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">💰</div>
                <p className="text-sm font-medium text-gray-700 group-hover:text-orange-600">Collect Fees</p>
              </button>
            </div>

            {/* System Status */}
            <div className="mt-6 pt-6 border-t border-gray-200">
              <h4 className="text-sm font-medium text-gray-900 mb-3">System Status</h4>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Database</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-gray-500">Online</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Backup Status</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-gray-500">Updated 2h ago</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Server Load</span>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <span className="text-sm text-gray-500">Moderate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}