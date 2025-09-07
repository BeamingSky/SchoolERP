import { useState } from "react";
import Layout from "../components/Layout";

type ClassInfo = {
  ClassID: string;
  Section: string;
  students: number;
  male: number;
  female: number;
  teachers: number;
  classTeacher: string;
  attendancePercent: number;
  avgMarks: number;
  subjects: string[];
  room: string;
  schedule: string;
  capacity: number;
  fees: {
    total: number;
    collected: number;
    pending: number;
  };
  recentActivity: string;
  status: "Active" | "Inactive" | "Holiday";
};

export default function Classes() {
  const [selectedView, setSelectedView] = useState<"grid" | "table">("grid");
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState<"All" | "Active" | "Inactive" | "Holiday">("All");
  const [sortBy, setSortBy] = useState<"name" | "students" | "attendance" | "marks">("name");

  const classes: ClassInfo[] = [
    { 
      ClassID: "10th", 
      Section: "A", 
      students: 28, 
      male: 16, 
      female: 12, 
      teachers: 3, 
      classTeacher: "Mrs. Priya Sharma", 
      attendancePercent: 92, 
      avgMarks: 78,
      subjects: ["Math", "Science", "English", "Hindi", "Social Studies"],
      room: "Room 201",
      schedule: "8:00 AM - 2:00 PM",
      capacity: 35,
      fees: { total: 840000, collected: 756000, pending: 84000 },
      recentActivity: "Quiz scheduled for tomorrow",
      status: "Active"
    },
    { 
      ClassID: "10th", 
      Section: "B", 
      students: 32, 
      male: 18, 
      female: 14, 
      teachers: 3, 
      classTeacher: "Mr. Rajesh Verma", 
      attendancePercent: 88, 
      avgMarks: 82,
      subjects: ["Math", "Science", "English", "Hindi", "Social Studies"],
      room: "Room 202",
      schedule: "8:00 AM - 2:00 PM",
      capacity: 35,
      fees: { total: 960000, collected: 864000, pending: 96000 },
      recentActivity: "Parent meeting completed",
      status: "Active"
    },
    { 
      ClassID: "9th", 
      Section: "A", 
      students: 25, 
      male: 13, 
      female: 12, 
      teachers: 2, 
      classTeacher: "Ms. Anjali Gupta", 
      attendancePercent: 95, 
      avgMarks: 85,
      subjects: ["Math", "Science", "English", "Hindi"],
      room: "Room 101",
      schedule: "8:30 AM - 2:30 PM",
      capacity: 30,
      fees: { total: 750000, collected: 712500, pending: 37500 },
      recentActivity: "Field trip approved",
      status: "Active"
    },
    { 
      ClassID: "8th", 
      Section: "A", 
      students: 22, 
      male: 11, 
      female: 11, 
      teachers: 2, 
      classTeacher: "Mr. Suresh Kumar", 
      attendancePercent: 87, 
      avgMarks: 79,
      subjects: ["Math", "Science", "English", "Hindi"],
      room: "Room 102",
      schedule: "9:00 AM - 3:00 PM",
      capacity: 30,
      fees: { total: 660000, collected: 594000, pending: 66000 },
      recentActivity: "Sports day participation",
      status: "Active"
    },
    { 
      ClassID: "7th", 
      Section: "B", 
      students: 0, 
      male: 0, 
      female: 0, 
      teachers: 0, 
      classTeacher: "TBD", 
      attendancePercent: 0, 
      avgMarks: 0,
      subjects: [],
      room: "Room 103",
      schedule: "TBD",
      capacity: 25,
      fees: { total: 0, collected: 0, pending: 0 },
      recentActivity: "Class formation pending",
      status: "Inactive"
    }
  ];

  const filteredClasses = classes
    .filter(cls => {
      const matchesSearch = `${cls.ClassID} ${cls.Section} ${cls.classTeacher}`.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = filterStatus === "All" || cls.status === filterStatus;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "students":
          return b.students - a.students;
        case "attendance":
          return b.attendancePercent - a.attendancePercent;
        case "marks":
          return b.avgMarks - a.avgMarks;
        default:
          return `${a.ClassID} ${a.Section}`.localeCompare(`${b.ClassID} ${b.Section}`);
      }
    });

  const totalStats = {
    totalClasses: classes.filter(c => c.status === "Active").length,
    totalStudents: classes.reduce((sum, c) => sum + c.students, 0),
    avgAttendance: Math.round(classes.reduce((sum, c) => sum + c.attendancePercent, 0) / classes.length),
    avgMarks: Math.round(classes.reduce((sum, c) => sum + c.avgMarks, 0) / classes.length),
    totalFees: classes.reduce((sum, c) => sum + c.fees.total, 0),
    collectedFees: classes.reduce((sum, c) => sum + c.fees.collected, 0)
  };

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      "Active": "bg-green-100 text-green-800",
      "Inactive": "bg-gray-100 text-gray-800",
      "Holiday": "bg-yellow-100 text-yellow-800"
    };
    return statusStyles[status as keyof typeof statusStyles] || "bg-gray-100 text-gray-800";
  };

  const getAttendanceColor = (percent: number) => {
    if (percent >= 90) return "bg-green-500";
    if (percent >= 80) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getMarksColor = (marks: number) => {
    if (marks >= 85) return "bg-blue-500";
    if (marks >= 70) return "bg-purple-500";
    return "bg-orange-500";
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Class Management</h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage and monitor all classes efficiently
            </p>
          </div>
          
          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200">
              Add New Class
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200">
              Export Report
            </button>
          </div>
        </div>

        {/* Summary Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Classes</p>
                <p className="text-2xl font-bold text-gray-900">{totalStats.totalClasses}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                🏫
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Students</p>
                <p className="text-2xl font-bold text-gray-900">{totalStats.totalStudents}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-xl">
                👥
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Attendance</p>
                <p className="text-2xl font-bold text-gray-900">{totalStats.avgAttendance}%</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-xl">
                📊
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Avg Marks</p>
                <p className="text-2xl font-bold text-gray-900">{totalStats.avgMarks}%</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-xl">
                📈
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Fees Collected</p>
                <p className="text-xl font-bold text-gray-900">₹{(totalStats.collectedFees / 100000).toFixed(1)}L</p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center text-xl">
                💰
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Collection Rate</p>
                <p className="text-2xl font-bold text-gray-900">{Math.round((totalStats.collectedFees / totalStats.totalFees) * 100)}%</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-xl">
                📋
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Controls */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="flex-1">
                <input
                  type="text"
                  placeholder="Search classes, teachers..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
                <option value="Holiday">Holiday</option>
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="name">Sort by Name</option>
                <option value="students">Sort by Students</option>
                <option value="attendance">Sort by Attendance</option>
                <option value="marks">Sort by Marks</option>
              </select>
            </div>

            <div className="flex bg-gray-100 rounded-lg p-1">
              <button
                onClick={() => setSelectedView("grid")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  selectedView === "grid"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Grid View
              </button>
              <button
                onClick={() => setSelectedView("table")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  selectedView === "table"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Table View
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        {selectedView === "grid" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredClasses.map((cls) => (
              <div key={cls.ClassID + cls.Section} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-6 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-2xl font-bold">{cls.ClassID} - {cls.Section}</h3>
                      <p className="text-blue-100 mt-1">{cls.room}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(cls.status)} bg-opacity-20 text-white border border-white border-opacity-30`}>
                      {cls.status}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center space-x-4 text-sm">
                    <div className="flex items-center">
                      <span className="mr-1">👨‍🏫</span>
                      <span>{cls.classTeacher}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="mr-1">🕐</span>
                      <span>{cls.schedule}</span>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 space-y-4">
                  {/* Student Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-2xl font-bold text-gray-900">{cls.students}</p>
                      <p className="text-sm text-gray-600">Students</p>
                      <p className="text-xs text-gray-500">{cls.male}M / {cls.female}F</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-2xl font-bold text-gray-900">{cls.teachers}</p>
                      <p className="text-sm text-gray-600">Teachers</p>
                      <p className="text-xs text-gray-500">Assigned</p>
                    </div>
                    <div className="text-center p-3 bg-gray-50 rounded-lg">
                      <p className="text-2xl font-bold text-gray-900">{cls.capacity}</p>
                      <p className="text-sm text-gray-600">Capacity</p>
                      <p className="text-xs text-gray-500">{cls.capacity - cls.students} left</p>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">Attendance</span>
                        <span className="text-sm text-gray-600">{cls.attendancePercent}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${getAttendanceColor(cls.attendancePercent)}`}
                          style={{ width: `${cls.attendancePercent}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">Average Marks</span>
                        <span className="text-sm text-gray-600">{cls.avgMarks}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className={`h-2 rounded-full transition-all duration-300 ${getMarksColor(cls.avgMarks)}`}
                          style={{ width: `${cls.avgMarks}%` }}
                        ></div>
                      </div>
                    </div>

                    <div>
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-700">Fee Collection</span>
                        <span className="text-sm text-gray-600">{Math.round((cls.fees.collected / cls.fees.total) * 100) || 0}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full bg-green-500 transition-all duration-300"
                          style={{ width: `${(cls.fees.collected / cls.fees.total) * 100 || 0}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  {/* Subjects */}
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">Subjects</p>
                    <div className="flex flex-wrap gap-2">
                      {cls.subjects.map((subject, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                        >
                          {subject}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="bg-gray-50 rounded-lg p-3">
                    <p className="text-sm font-medium text-gray-700 mb-1">Recent Activity</p>
                    <p className="text-sm text-gray-600">{cls.recentActivity}</p>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-6 pb-6">
                  <div className="grid grid-cols-2 gap-2">
                    <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200">
                      View Details
                    </button>
                    <button className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-200">
                      Attendance
                    </button>
                    <button className="px-4 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors duration-200">
                      Add Student
                    </button>
                    <button className="px-4 py-2 bg-orange-600 text-white text-sm font-medium rounded-lg hover:bg-orange-700 transition-colors duration-200">
                      Manage
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Class</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Teacher</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Students</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Attendance</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Avg Marks</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredClasses.map((cls) => (
                    <tr key={cls.ClassID + cls.Section} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{cls.ClassID} - {cls.Section}</div>
                          <div className="text-sm text-gray-500">{cls.room}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{cls.classTeacher}</div>
                        <div className="text-sm text-gray-500">{cls.teachers} teacher(s)</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{cls.students}/{cls.capacity}</div>
                        <div className="text-sm text-gray-500">{cls.male}M, {cls.female}F</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${getAttendanceColor(cls.attendancePercent)}`}
                              style={{ width: `${cls.attendancePercent}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-900">{cls.attendancePercent}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                            <div 
                              className={`h-2 rounded-full ${getMarksColor(cls.avgMarks)}`}
                              style={{ width: `${cls.avgMarks}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-gray-900">{cls.avgMarks}%</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(cls.status)}`}>
                          {cls.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">View</button>
                          <button className="text-green-600 hover:text-green-900">Attendance</button>
                          <button className="text-purple-600 hover:text-purple-900">Manage</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {filteredClasses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">🏫</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No classes found</h3>
            <p className="text-gray-500">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </Layout>
  );
}