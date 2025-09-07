import { useState } from "react";
import Layout from "../components/Layout";

type Exam = {
  ExamID: string;
  ExamName: string;
  Subject: string;
  ClassID: string;
  Section: string;
  Date: string;
  Time: string;
  Duration: string;
  MaxMarks: number;
  AvgMarks: number;
  PassPercent: number;
  TotalStudents: number;
  StudentsAppeared: number;
  Status: "Scheduled" | "Ongoing" | "Completed" | "Cancelled";
  ExamType: "Unit Test" | "Midterm" | "Final" | "Assignment" | "Practical";
  Venue: string;
  Supervisor: string;
};

type StudentResult = {
  StudentID: string;
  Name: string;
  RollNumber: string;
  Marks: number;
  MaxMarks: number;
  Grade: string;
  Status: "Pass" | "Fail" | "Absent";
  Rank: number;
};

export default function Exams() {
  const [selectedView, setSelectedView] = useState<
    "calendar" | "results" | "schedule"
  >("calendar");
  const [classFilter, setClassFilter] = useState("");
  const [examFilter, setExamFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [selectedExam, setSelectedExam] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState("");

  const exams: Exam[] = [
    {
      ExamID: "E001",
      ExamName: "Mathematics Unit Test 1",
      Subject: "Mathematics",
      ClassID: "10th",
      Section: "A",
      Date: "2025-09-15",
      Time: "09:00 AM",
      Duration: "2 hours",
      MaxMarks: 100,
      AvgMarks: 78,
      PassPercent: 92,
      TotalStudents: 30,
      StudentsAppeared: 28,
      Status: "Completed",
      ExamType: "Unit Test",
      Venue: "Room 201",
      Supervisor: "Mrs. Sharma",
    },
    {
      ExamID: "E002",
      ExamName: "Science Midterm Examination",
      Subject: "Science",
      ClassID: "10th",
      Section: "B",
      Date: "2025-09-20",
      Time: "10:00 AM",
      Duration: "3 hours",
      MaxMarks: 100,
      AvgMarks: 82,
      PassPercent: 88,
      TotalStudents: 32,
      StudentsAppeared: 30,
      Status: "Completed",
      ExamType: "Midterm",
      Venue: "Room 202",
      Supervisor: "Mr. Kumar",
    },
    {
      ExamID: "E003",
      ExamName: "English Final Examination",
      Subject: "English",
      ClassID: "9th",
      Section: "A",
      Date: "2025-09-25",
      Time: "09:30 AM",
      Duration: "3 hours",
      MaxMarks: 100,
      AvgMarks: 0,
      PassPercent: 0,
      TotalStudents: 25,
      StudentsAppeared: 0,
      Status: "Scheduled",
      ExamType: "Final",
      Venue: "Room 101",
      Supervisor: "Ms. Gupta",
    },
    {
      ExamID: "E004",
      ExamName: "Hindi Literature Assessment",
      Subject: "Hindi",
      ClassID: "9th",
      Section: "B",
      Date: "2025-09-08",
      Time: "11:00 AM",
      Duration: "2.5 hours",
      MaxMarks: 80,
      AvgMarks: 68,
      PassPercent: 85,
      TotalStudents: 28,
      StudentsAppeared: 26,
      Status: "Completed",
      ExamType: "Assignment",
      Venue: "Room 102",
      Supervisor: "Mrs. Patel",
    },
    {
      ExamID: "E005",
      ExamName: "Physics Practical Exam",
      Subject: "Physics",
      ClassID: "10th",
      Section: "A",
      Date: "2025-09-12",
      Time: "02:00 PM",
      Duration: "2 hours",
      MaxMarks: 50,
      AvgMarks: 42,
      PassPercent: 96,
      TotalStudents: 30,
      StudentsAppeared: 29,
      Status: "Ongoing",
      ExamType: "Practical",
      Venue: "Physics Lab",
      Supervisor: "Dr. Singh",
    },
  ];

  const sampleResults: StudentResult[] = [
    {
      StudentID: "S001",
      Name: "Aarav Sharma",
      RollNumber: "01",
      Marks: 85,
      MaxMarks: 100,
      Grade: "A",
      Status: "Pass",
      Rank: 3,
    },
    {
      StudentID: "S002",
      Name: "Priya Patel",
      RollNumber: "02",
      Marks: 92,
      MaxMarks: 100,
      Grade: "A+",
      Status: "Pass",
      Rank: 1,
    },
    {
      StudentID: "S003",
      Name: "Rohit Kumar",
      RollNumber: "03",
      Marks: 78,
      MaxMarks: 100,
      Grade: "B+",
      Status: "Pass",
      Rank: 5,
    },
    {
      StudentID: "S004",
      Name: "Ananya Singh",
      RollNumber: "04",
      Marks: 0,
      MaxMarks: 100,
      Grade: "F",
      Status: "Absent",
      Rank: 0,
    },
    {
      StudentID: "S005",
      Name: "Vikram Yadav",
      RollNumber: "05",
      Marks: 88,
      MaxMarks: 100,
      Grade: "A",
      Status: "Pass",
      Rank: 2,
    },
  ];

  const filteredExams = exams.filter((exam) => {
    const matchesClass = !classFilter || exam.ClassID === classFilter;
    const matchesExam = !examFilter || exam.ExamType === examFilter;
    const matchesStatus = !statusFilter || exam.Status === statusFilter;
    const matchesSearch =
      !searchTerm ||
      exam.ExamName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.Subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
      exam.Supervisor.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesClass && matchesExam && matchesStatus && matchesSearch;
  });

  const uniqueClasses = Array.from(new Set(exams.map((s) => s.ExamName)));
  const uniqueExamTypes = Array.from(new Set(exams.map((s) => s.ExamName)));

  const examStats = {
    total: exams.length,
    completed: exams.filter((e) => e.Status === "Completed").length,
    scheduled: exams.filter((e) => e.Status === "Scheduled").length,
    ongoing: exams.filter((e) => e.Status === "Ongoing").length,
    avgPassRate:
      Math.round(
        exams
          .filter((e) => e.Status === "Completed")
          .reduce((sum, e) => sum + e.PassPercent, 0) /
          exams.filter((e) => e.Status === "Completed").length
      ) || 0,
    totalStudents: exams.reduce((sum, e) => sum + e.TotalStudents, 0),
  };

  const getStatusBadge = (status: string) => {
    const statusStyles = {
      Scheduled: "bg-blue-100 text-blue-800",
      Ongoing: "bg-yellow-100 text-yellow-800",
      Completed: "bg-green-100 text-green-800",
      Cancelled: "bg-red-100 text-red-800",
    };
    return (
      statusStyles[status as keyof typeof statusStyles] ||
      "bg-gray-100 text-gray-800"
    );
  };

  const getExamTypeColor = (type: string) => {
    const typeColors = {
      "Unit Test": "bg-purple-500",
      Midterm: "bg-blue-500",
      Final: "bg-red-500",
      Assignment: "bg-green-500",
      Practical: "bg-orange-500",
    };
    return typeColors[type as keyof typeof typeColors] || "bg-gray-500";
  };

  const getGradeColor = (grade: string) => {
    if (grade === "A+" || grade === "A") return "text-green-600";
    if (grade === "B+" || grade === "B") return "text-blue-600";
    if (grade === "C+" || grade === "C") return "text-yellow-600";
    return "text-red-600";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Exam Management
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Schedule, monitor, and analyze examination results
            </p>
          </div>

          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200">
              Schedule New Exam
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors duration-200">
              Export Results
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Exams</p>
                <p className="text-2xl font-bold text-gray-900">
                  {examStats.total}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                📋
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Completed</p>
                <p className="text-2xl font-bold text-green-600">
                  {examStats.completed}
                </p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-xl">
                ✅
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Scheduled</p>
                <p className="text-2xl font-bold text-blue-600">
                  {examStats.scheduled}
                </p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-xl">
                📅
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Ongoing</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {examStats.ongoing}
                </p>
              </div>
              <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center text-xl">
                ⏳
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">
                  Avg Pass Rate
                </p>
                <p className="text-2xl font-bold text-purple-600">
                  {examStats.avgPassRate}%
                </p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-xl">
                📊
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Students</p>
                <p className="text-2xl font-bold text-orange-600">
                  {examStats.totalStudents}
                </p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center text-xl">
                👥
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setSelectedView("calendar")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                selectedView === "calendar"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              📅 Schedule
            </button>
            <button
              onClick={() => setSelectedView("results")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                selectedView === "results"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              📊 Results
            </button>
            <button
              onClick={() => setSelectedView("schedule")}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors ${
                selectedView === "schedule"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              📋 Overview
            </button>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            <input
              type="text"
              placeholder="Search exams, subjects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />

            <select
              value={classFilter}
              onChange={(e) => setClassFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Classes</option>
              {uniqueClasses.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>

            <select
              value={examFilter}
              onChange={(e) => setExamFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Exam Types</option>
              {uniqueExamTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="">All Status</option>
              <option value="Scheduled">Scheduled</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Completed">Completed</option>
              <option value="Cancelled">Cancelled</option>
            </select>

            <button
              onClick={() => {
                setClassFilter("");
                setExamFilter("");
                setStatusFilter("");
                setSearchTerm("");
              }}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Content */}
        {selectedView === "calendar" && (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredExams.map((exam) => (
              <div
                key={exam.ExamID}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow duration-200"
              >
                {/* Header */}
                <div
                  className={`${getExamTypeColor(
                    exam.ExamType
                  )} p-4 text-white`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{exam.ExamName}</h3>
                      <p className="text-sm opacity-90">
                        {exam.Subject} • {exam.ClassID}-{exam.Section}
                      </p>
                    </div>
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium bg-white bg-opacity-20`}
                    >
                      {exam.ExamType}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4 space-y-4">
                  {/* Exam Details */}
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-gray-500">Date & Time</p>
                      <p className="font-medium">{formatDate(exam.Date)}</p>
                      <p className="text-gray-600">{exam.Time}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Duration</p>
                      <p className="font-medium">{exam.Duration}</p>
                      <p className="text-gray-600">{exam.MaxMarks} marks</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Venue</p>
                      <p className="font-medium">{exam.Venue}</p>
                    </div>
                    <div>
                      <p className="text-gray-500">Supervisor</p>
                      <p className="font-medium">{exam.Supervisor}</p>
                    </div>
                  </div>

                  {/* Status */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
                        exam.Status
                      )}`}
                    >
                      {exam.Status}
                    </span>
                    <p className="text-sm text-gray-600">
                      {exam.StudentsAppeared}/{exam.TotalStudents} appeared
                    </p>
                  </div>

                  {/* Results (for completed exams) */}
                  {exam.Status === "Completed" && (
                    <div className="space-y-2">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-700">
                            Average Score
                          </span>
                          <span className="text-sm text-gray-600">
                            {exam.AvgMarks}/{exam.MaxMarks}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                            style={{
                              width: `${
                                (exam.AvgMarks / exam.MaxMarks) * 100
                              }%`,
                            }}
                          ></div>
                        </div>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-sm font-medium text-gray-700">
                            Pass Rate
                          </span>
                          <span className="text-sm text-gray-600">
                            {exam.PassPercent}%
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-green-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${exam.PassPercent}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-2 pt-2">
                    {exam.Status === "Completed" ? (
                      <>
                        <button
                          onClick={() => setSelectedExam(exam.ExamID)}
                          className="flex-1 px-3 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors duration-200"
                        >
                          View Results
                        </button>
                        <button className="flex-1 px-3 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors duration-200">
                          Download Report
                        </button>
                      </>
                    ) : exam.Status === "Scheduled" ? (
                      <>
                        <button className="flex-1 px-3 py-2 bg-purple-600 text-white text-sm font-medium rounded-lg hover:bg-purple-700 transition-colors duration-200">
                          Edit Exam
                        </button>
                        <button className="flex-1 px-3 py-2 bg-orange-600 text-white text-sm font-medium rounded-lg hover:bg-orange-700 transition-colors duration-200">
                          Notify Students
                        </button>
                      </>
                    ) : (
                      <button className="w-full px-3 py-2 bg-yellow-600 text-white text-sm font-medium rounded-lg hover:bg-yellow-700 transition-colors duration-200">
                        Monitor Exam
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {selectedView === "results" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            {selectedExam ? (
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">
                    Results:{" "}
                    {exams.find((e) => e.ExamID === selectedExam)?.ExamName}
                  </h3>
                  <button
                    onClick={() => setSelectedExam(null)}
                    className="text-gray-500 hover:text-gray-700"
                  >
                    ← Back to Exams
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Rank
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Student
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Marks
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Grade
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Status
                        </th>
                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                          Actions
                        </th>
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {sampleResults.map((result) => (
                        <tr key={result.StudentID} className="hover:bg-gray-50">
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center">
                              {result.Rank > 0 && (
                                <span
                                  className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-white ${
                                    result.Rank === 1
                                      ? "bg-yellow-500"
                                      : result.Rank === 2
                                      ? "bg-gray-400"
                                      : result.Rank === 3
                                      ? "bg-orange-500"
                                      : "bg-blue-500"
                                  }`}
                                >
                                  {result.Rank}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div>
                              <div className="text-sm font-medium text-gray-900">
                                {result.Name}
                              </div>
                              <div className="text-sm text-gray-500">
                                Roll: {result.RollNumber}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="text-sm text-gray-900">
                              {result.Status === "Absent"
                                ? "Absent"
                                : `${result.Marks}/${result.MaxMarks}`}
                            </div>
                            <div className="text-sm text-gray-500">
                              {result.Status !== "Absent" &&
                                `${Math.round(
                                  (result.Marks / result.MaxMarks) * 100
                                )}%`}
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`text-sm font-medium ${getGradeColor(
                                result.Grade
                              )}`}
                            >
                              {result.Grade}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span
                              className={`px-2 py-1 text-xs font-medium rounded-full ${
                                result.Status === "Pass"
                                  ? "bg-green-100 text-green-800"
                                  : result.Status === "Fail"
                                  ? "bg-red-100 text-red-800"
                                  : "bg-gray-100 text-gray-800"
                              }`}
                            >
                              {result.Status}
                            </span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                            <button className="text-blue-600 hover:text-blue-900 mr-3">
                              View Details
                            </button>
                            <button className="text-green-600 hover:text-green-900">
                              Send Report
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="text-gray-400 text-6xl mb-4">📊</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Select an Exam
                </h3>
                <p className="text-gray-500">
                  Choose an exam from the schedule to view detailed results
                </p>
              </div>
            )}
          </div>
        )}

        {selectedView === "schedule" && (
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Exam
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Class
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date & Time
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Duration
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Results
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredExams.map((exam) => (
                    <tr key={exam.ExamID} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {exam.ExamName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {exam.Subject}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {exam.ClassID} - {exam.Section}
                        </div>
                        <div className="text-sm text-gray-500">
                          {exam.Venue}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {formatDate(exam.Date)}
                        </div>
                        <div className="text-sm text-gray-500">{exam.Time}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">
                          {exam.Duration}
                        </div>
                        <div className="text-sm text-gray-500">
                          {exam.MaxMarks} marks
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusBadge(
                            exam.Status
                          )}`}
                        >
                          {exam.Status}
                        </span>
                        <div className="text-sm text-gray-500 mt-1">
                          {exam.StudentsAppeared}/{exam.TotalStudents} appeared
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {exam.Status === "Completed" ? (
                          <div className="space-y-1">
                            <div className="flex items-center text-sm">
                              <span className="text-gray-500 mr-2">Avg:</span>
                              <span className="font-medium">
                                {exam.AvgMarks}%
                              </span>
                            </div>
                            <div className="flex items-center text-sm">
                              <span className="text-gray-500 mr-2">Pass:</span>
                              <span className="font-medium text-green-600">
                                {exam.PassPercent}%
                              </span>
                            </div>
                          </div>
                        ) : (
                          <span className="text-sm text-gray-400">Pending</span>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <div className="flex space-x-2">
                          {exam.Status === "Completed" ? (
                            <>
                              <button
                                onClick={() => setSelectedExam(exam.ExamID)}
                                className="text-blue-600 hover:text-blue-900"
                              >
                                Results
                              </button>
                              <button className="text-green-600 hover:text-green-900">
                                Export
                              </button>
                            </>
                          ) : exam.Status === "Scheduled" ? (
                            <>
                              <button className="text-purple-600 hover:text-purple-900">
                                Edit
                              </button>
                              <button className="text-orange-600 hover:text-orange-900">
                                Notify
                              </button>
                            </>
                          ) : (
                            <button className="text-yellow-600 hover:text-yellow-900">
                              Monitor
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Empty State */}
        {filteredExams.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 text-6xl mb-4">📋</div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              No exams found
            </h3>
            <p className="text-gray-500">
              Try adjusting your search or filter criteria
            </p>
            <button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
              Schedule New Exam
            </button>
          </div>
        )}

        {/* Quick Actions Panel */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors duration-200 group">
              <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">
                📝
              </div>
              <p className="text-sm font-medium text-gray-700 group-hover:text-blue-600">
                Create Exam
              </p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors duration-200 group">
              <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">
                📊
              </div>
              <p className="text-sm font-medium text-gray-700 group-hover:text-green-600">
                View Analytics
              </p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors duration-200 group">
              <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">
                📧
              </div>
              <p className="text-sm font-medium text-gray-700 group-hover:text-purple-600">
                Send Notifications
              </p>
            </button>
            <button className="p-4 border-2 border-dashed border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors duration-200 group">
              <div className="text-2xl mb-2 group-hover:scale-110 transition-transform duration-200">
                📄
              </div>
              <p className="text-sm font-medium text-gray-700 group-hover:text-orange-600">
                Generate Reports
              </p>
            </button>
          </div>
        </div>
      </div>
    </Layout>
  );
}
