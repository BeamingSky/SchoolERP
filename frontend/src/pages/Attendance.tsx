import { useState, useEffect } from "react";
import Layout from "../components/Layout";

type AttendanceRecord = {
  StudentID: string;
  Name: string;
  RollNumber: string;
  ClassID: string;
  Section: string;
  Status: "Present" | "Absent" | "Late" | "Excused";
  Remarks: string;
  Date: string;
  MarkedAt?: string;
};

type Student = {
  StudentID: string;
  Name: string;
  RollNumber: string;
  ClassID: string;
  Section: string;
  ParentContact: string;
};

export default function Attendance() {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [date, setDate] = useState<string>(
    new Date().toISOString().slice(0, 10)
  );
  const [classFilter, setClassFilter] = useState<string>("");
  const [sectionFilter, setSectionFilter] = useState<string>("");
  const [selectedView, setSelectedView] = useState<"mark" | "report">("mark");
  const [bulkStatus, setBulkStatus] = useState<
    "Present" | "Absent" | "Late" | "Excused"
  >("Present");
  const [showSaveNotification, setShowSaveNotification] = useState(false);

  const sampleStudents: Student[] = [
    {
      StudentID: "S001",
      Name: "Aarav Sharma",
      RollNumber: "01",
      ClassID: "10th",
      Section: "A",
      ParentContact: "+91-9876543210",
    },
    {
      StudentID: "S002",
      Name: "Priya Patel",
      RollNumber: "02",
      ClassID: "10th",
      Section: "A",
      ParentContact: "+91-9876543211",
    },
    {
      StudentID: "S003",
      Name: "Rohit Kumar",
      RollNumber: "03",
      ClassID: "10th",
      Section: "A",
      ParentContact: "+91-9876543212",
    },
    {
      StudentID: "S004",
      Name: "Ananya Singh",
      RollNumber: "04",
      ClassID: "10th",
      Section: "B",
      ParentContact: "+91-9876543213",
    },
    {
      StudentID: "S005",
      Name: "Vikram Yadav",
      RollNumber: "05",
      ClassID: "10th",
      Section: "B",
      ParentContact: "+91-9876543214",
    },
    {
      StudentID: "S006",
      Name: "Sneha Gupta",
      RollNumber: "06",
      ClassID: "9th",
      Section: "A",
      ParentContact: "+91-9876543215",
    },
    {
      StudentID: "S007",
      Name: "Arjun Reddy",
      RollNumber: "07",
      ClassID: "9th",
      Section: "A",
      ParentContact: "+91-9876543216",
    },
    {
      StudentID: "S008",
      Name: "Kavya Nair",
      RollNumber: "08",
      ClassID: "9th",
      Section: "B",
      ParentContact: "+91-9876543217",
    },
  ];

  const uniqueClasses = Array.from(
    new Set(sampleStudents.map((s) => s.ClassID))
  );
  const uniqueSections = Array.from(
    new Set(sampleStudents.map((s) => s.Section))
  );

  const filteredStudents = sampleStudents.filter((student) => {
    const classMatch = !classFilter || student.ClassID === classFilter;
    const sectionMatch = !sectionFilter || student.Section === sectionFilter;
    return classMatch && sectionMatch;
  });

  const handleMarkAttendance = (
    studentID: string,
    status: "Present" | "Absent" | "Late" | "Excused"
  ) => {
    setAttendance((prev) => {
      const existing = prev.find(
        (a) => a.StudentID === studentID && a.Date === date
      );
      const student = sampleStudents.find((s) => s.StudentID === studentID)!;

      if (existing) {
        return prev.map((a) =>
          a.StudentID === studentID && a.Date === date
            ? {
                ...a,
                Status: status,
                MarkedAt: new Date().toLocaleTimeString(),
              }
            : a
        );
      } else {
        return [
          ...prev,
          {
            ...student,
            Status: status,
            Remarks: "",
            Date: date,
            MarkedAt: new Date().toLocaleTimeString(),
          },
        ];
      }
    });
  };

  const handleBulkAttendance = () => {
    filteredStudents.forEach((student) => {
      handleMarkAttendance(student.StudentID, bulkStatus);
    });
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 3000);
  };

  const handleSaveAttendance = () => {
    // Simulate API call
    setShowSaveNotification(true);
    setTimeout(() => setShowSaveNotification(false), 3000);
  };

  const stats = {
    total: filteredStudents.length,
    present: attendance.filter(
      (a) =>
        a.Status === "Present" &&
        a.Date === date &&
        filteredStudents.some((s) => s.StudentID === a.StudentID)
    ).length,
    absent: attendance.filter(
      (a) =>
        a.Status === "Absent" &&
        a.Date === date &&
        filteredStudents.some((s) => s.StudentID === a.StudentID)
    ).length,
    late: attendance.filter(
      (a) =>
        a.Status === "Late" &&
        a.Date === date &&
        filteredStudents.some((s) => s.StudentID === a.StudentID)
    ).length,
    excused: attendance.filter(
      (a) =>
        a.Status === "Excused" &&
        a.Date === date &&
        filteredStudents.some((s) => s.StudentID === a.StudentID)
    ).length,
    unmarked:
      filteredStudents.length -
      attendance.filter(
        (a) =>
          a.Date === date &&
          filteredStudents.some((s) => s.StudentID === a.StudentID)
      ).length,
  };

  const attendancePercentage =
    stats.total > 0 ? Math.round((stats.present / stats.total) * 100) : 0;

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Present":
        return "✓";
      case "Absent":
        return "✗";
      case "Late":
        return "⏰";
      case "Excused":
        return "📄";
      default:
        return "?";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Present":
        return "bg-green-500 text-white";
      case "Absent":
        return "bg-red-500 text-white";
      case "Late":
        return "bg-yellow-500 text-white";
      case "Excused":
        return "bg-blue-500 text-white";
      default:
        return "bg-gray-200 text-gray-700";
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Attendance Management
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Track and manage student attendance efficiently
            </p>
          </div>

          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
            <div className="flex rounded-lg bg-gray-100 p-1">
              <button
                onClick={() => setSelectedView("mark")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  selectedView === "mark"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                Mark Attendance
              </button>
              <button
                onClick={() => setSelectedView("report")}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                  selectedView === "report"
                    ? "bg-white text-gray-900 shadow-sm"
                    : "text-gray-600 hover:text-gray-900"
                }`}
              >
                View Reports
              </button>
            </div>

            <button
              onClick={handleSaveAttendance}
              className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Save Attendance
            </button>
          </div>
        </div>

        {/* Save Notification */}
        {showSaveNotification && (
          <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 flex items-center space-x-2">
            <span className="text-lg">✓</span>
            <span>Attendance saved successfully!</span>
          </div>
        )}

        {selectedView === "mark" && (
          <>
            {/* Filters and Controls */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Class
                  </label>
                  <select
                    value={classFilter}
                    onChange={(e) => setClassFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Classes</option>
                    {uniqueClasses.map((cls) => (
                      <option key={cls} value={cls}>
                        {cls}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Section
                  </label>
                  <select
                    value={sectionFilter}
                    onChange={(e) => setSectionFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Sections</option>
                    {uniqueSections.map((section) => (
                      <option key={section} value={section}>
                        Section {section}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Bulk Action
                  </label>
                  <div className="flex space-x-2">
                    <select
                      value={bulkStatus}
                      onChange={(e) => setBulkStatus(e.target.value as any)}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    >
                      <option value="Present">Present</option>
                      <option value="Absent">Absent</option>
                      <option value="Late">Late</option>
                      <option value="Excused">Excused</option>
                    </select>
                    <button
                      onClick={handleBulkAttendance}
                      className="px-3 py-2 bg-gray-600 text-white text-sm rounded-lg hover:bg-gray-700 transition-colors"
                      disabled={filteredStudents.length === 0}
                    >
                      Apply All
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Statistics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Total</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {stats.total}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-xl">
                    👥
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Present</p>
                    <p className="text-2xl font-bold text-green-600">
                      {stats.present}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-xl">
                    ✓
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Absent</p>
                    <p className="text-2xl font-bold text-red-600">
                      {stats.absent}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-xl">
                    ✗
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Late</p>
                    <p className="text-2xl font-bold text-yellow-600">
                      {stats.late}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center text-xl">
                    ⏰
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">Excused</p>
                    <p className="text-2xl font-bold text-blue-600">
                      {stats.excused}
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                    📄
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600">
                      Attendance
                    </p>
                    <p className="text-2xl font-bold text-purple-600">
                      {attendancePercentage}%
                    </p>
                  </div>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-xl">
                    📊
                  </div>
                </div>
              </div>
            </div>

            {/* Attendance Table */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900">
                  Student Attendance ({filteredStudents.length} students)
                </h3>
                <div className="text-sm text-gray-500">
                  {new Date(date).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                </div>
              </div>

              {filteredStudents.length === 0 ? (
                <div className="text-center py-12">
                  <div className="text-gray-400 text-6xl mb-4">📋</div>
                  <p className="text-gray-500 text-lg">No students found</p>
                  <p className="text-gray-400 text-sm mt-2">
                    Try adjusting your filters
                  </p>
                </div>
              ) : (
                <>
                  {/* Desktop Table */}
                  <div className="hidden lg:block overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Student
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Class/Section
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Remarks
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Time
                          </th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {filteredStudents.map((student) => {
                          const record = attendance.find(
                            (a) =>
                              a.StudentID === student.StudentID &&
                              a.Date === date
                          );
                          return (
                            <tr
                              key={student.StudentID}
                              className="hover:bg-gray-50"
                            >
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex items-center">
                                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                                    <span className="text-blue-600 font-semibold text-sm">
                                      {student.Name.split(" ")
                                        .map((n) => n[0])
                                        .join("")}
                                    </span>
                                  </div>
                                  <div>
                                    <div className="text-sm font-medium text-gray-900">
                                      {student.Name}
                                    </div>
                                    <div className="text-sm text-gray-500">
                                      Roll: {student.RollNumber}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="text-sm text-gray-900">
                                  {student.ClassID}
                                </div>
                                <div className="text-sm text-gray-500">
                                  Section {student.Section}
                                </div>
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap">
                                <div className="flex space-x-2">
                                  {(
                                    [
                                      "Present",
                                      "Absent",
                                      "Late",
                                      "Excused",
                                    ] as const
                                  ).map((status) => (
                                    <button
                                      key={status}
                                      onClick={() =>
                                        handleMarkAttendance(
                                          student.StudentID,
                                          status
                                        )
                                      }
                                      className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
                                        record?.Status === status
                                          ? getStatusColor(status)
                                          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                      }`}
                                      title={status}
                                    >
                                      {getStatusIcon(status)}
                                    </button>
                                  ))}
                                </div>
                              </td>
                              <td className="px-6 py-4">
                                <input
                                  type="text"
                                  value={record?.Remarks || ""}
                                  onChange={(e) =>
                                    setAttendance((prev) =>
                                      prev.map((a) =>
                                        a.StudentID === student.StudentID &&
                                        a.Date === date
                                          ? { ...a, Remarks: e.target.value }
                                          : a
                                      )
                                    )
                                  }
                                  placeholder="Add remarks..."
                                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {record?.MarkedAt || "-"}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Mobile Cards */}
                  <div className="lg:hidden">
                    {filteredStudents.map((student) => {
                      const record = attendance.find(
                        (a) =>
                          a.StudentID === student.StudentID && a.Date === date
                      );
                      return (
                        <div
                          key={student.StudentID}
                          className="border-b border-gray-200 last:border-b-0 p-4"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center">
                              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center mr-3">
                                <span className="text-blue-600 font-semibold text-sm">
                                  {student.Name.split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </span>
                              </div>
                              <div>
                                <h4 className="font-medium text-gray-900">
                                  {student.Name}
                                </h4>
                                <p className="text-sm text-gray-500">
                                  {student.ClassID} - Section {student.Section}
                                </p>
                              </div>
                            </div>
                            {record?.MarkedAt && (
                              <span className="text-xs text-gray-500">
                                {record.MarkedAt}
                              </span>
                            )}
                          </div>

                          <div className="flex space-x-2 mb-3">
                            {(
                              ["Present", "Absent", "Late", "Excused"] as const
                            ).map((status) => (
                              <button
                                key={status}
                                onClick={() =>
                                  handleMarkAttendance(
                                    student.StudentID,
                                    status
                                  )
                                }
                                className={`flex-1 py-2 px-3 rounded-lg text-xs font-medium transition-all duration-200 ${
                                  record?.Status === status
                                    ? getStatusColor(status)
                                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                }`}
                              >
                                <span className="mr-1">
                                  {getStatusIcon(status)}
                                </span>
                                {status}
                              </button>
                            ))}
                          </div>

                          <input
                            type="text"
                            value={record?.Remarks || ""}
                            onChange={(e) =>
                              setAttendance((prev) =>
                                prev.map((a) =>
                                  a.StudentID === student.StudentID &&
                                  a.Date === date
                                    ? { ...a, Remarks: e.target.value }
                                    : a
                                )
                              )
                            }
                            placeholder="Add remarks..."
                            className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </>
        )}

        {selectedView === "report" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">📊</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Attendance Reports
              </h3>
              <p className="text-gray-500">
                Detailed attendance reports and analytics coming soon...
              </p>
              <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Generate Report
              </button>
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
