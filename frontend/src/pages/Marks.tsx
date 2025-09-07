// marks.tsx

import { useState } from "react";
import Layout from "../components/Layout";

// Defines the structure for marks in a single subject.
type SubjectMark = {
  SubjectID: string;
  SubjectName: string;
  MarksObtained: number;
  MaxMarks: number;
  Grade: string;
  Status: "Pass" | "Fail";
};

// Defines the structure for a student's complete marksheet.
type StudentMarks = {
  StudentID: string;
  Name: string;
  RollNumber: string;
  ClassID: string;
  Section: string;
  TotalMarks: number;
  MaxTotalMarks: number;
  Percentage: number;
  OverallGrade: string;
  Rank: number;
  Status: "Promoted" | "Detained" | "On Hold";
  Subjects: SubjectMark[];
};

export default function Marks() {
  const [selectedView, setSelectedView] = useState<"overview" | "analytics">(
    "overview"
  );
  const [classFilter, setClassFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStudent, setSelectedStudent] = useState<StudentMarks | null>(
    null
  );

  // Sample data for student marks
  const studentMarks: StudentMarks[] = [
    {
      StudentID: "S10A01",
      Name: "Aarav Sharma",
      RollNumber: "01",
      ClassID: "10th",
      Section: "A",
      TotalMarks: 455,
      MaxTotalMarks: 500,
      Percentage: 91,
      OverallGrade: "A+",
      Rank: 1,
      Status: "Promoted",
      Subjects: [
        { SubjectID: "SUB01", SubjectName: "Mathematics", MarksObtained: 95, MaxMarks: 100, Grade: "A+", Status: "Pass" },
        { SubjectID: "SUB02", SubjectName: "Science", MarksObtained: 92, MaxMarks: 100, Grade: "A+", Status: "Pass" },
        { SubjectID: "SUB03", SubjectName: "English", MarksObtained: 88, MaxMarks: 100, Grade: "A", Status: "Pass" },
        { SubjectID: "SUB04", SubjectName: "Social Studies", MarksObtained: 90, MaxMarks: 100, Grade: "A+", Status: "Pass" },
        { SubjectID: "SUB05", SubjectName: "Hindi", MarksObtained: 90, MaxMarks: 100, Grade: "A+", Status: "Pass" },
      ],
    },
    {
      StudentID: "S10A02",
      Name: "Priya Patel",
      RollNumber: "02",
      ClassID: "10th",
      Section: "A",
      TotalMarks: 420,
      MaxTotalMarks: 500,
      Percentage: 84,
      OverallGrade: "A",
      Rank: 2,
      Status: "Promoted",
      Subjects: [
        { SubjectID: "SUB01", SubjectName: "Mathematics", MarksObtained: 85, MaxMarks: 100, Grade: "A", Status: "Pass" },
        { SubjectID: "SUB02", SubjectName: "Science", MarksObtained: 88, MaxMarks: 100, Grade: "A", Status: "Pass" },
        { SubjectID: "SUB03", SubjectName: "English", MarksObtained: 82, MaxMarks: 100, Grade: "A", Status: "Pass" },
        { SubjectID: "SUB04", SubjectName: "Social Studies", MarksObtained: 85, MaxMarks: 100, Grade: "A", Status: "Pass" },
        { SubjectID: "SUB05", SubjectName: "Hindi", MarksObtained: 80, MaxMarks: 100, Grade: "A", Status: "Pass" },
      ],
    },
    {
      StudentID: "S09B05",
      Name: "Rohan Kumar",
      RollNumber: "05",
      ClassID: "9th",
      Section: "B",
      TotalMarks: 310,
      MaxTotalMarks: 500,
      Percentage: 62,
      OverallGrade: "C+",
      Rank: 15,
      Status: "Promoted",
      Subjects: [
        { SubjectID: "SUB01", SubjectName: "Mathematics", MarksObtained: 60, MaxMarks: 100, Grade: "C", Status: "Pass" },
        { SubjectID: "SUB02", SubjectName: "Science", MarksObtained: 55, MaxMarks: 100, Grade: "D", Status: "Pass" },
        { SubjectID: "SUB03", SubjectName: "English", MarksObtained: 70, MaxMarks: 100, Grade: "B", Status: "Pass" },
        { SubjectID: "SUB04", SubjectName: "Social Studies", MarksObtained: 65, MaxMarks: 100, Grade: "C", Status: "Pass" },
        { SubjectID: "SUB05", SubjectName: "Sanskrit", MarksObtained: 60, MaxMarks: 100, Grade: "C", Status: "Pass" },
      ],
    },
     {
      StudentID: "S09B06",
      Name: "Sneha Gupta",
      RollNumber: "06",
      ClassID: "9th",
      Section: "B",
      TotalMarks: 240,
      MaxTotalMarks: 500,
      Percentage: 48,
      OverallGrade: "F",
      Rank: 28,
      Status: "Detained",
      Subjects: [
        { SubjectID: "SUB01", SubjectName: "Mathematics", MarksObtained: 30, MaxMarks: 100, Grade: "F", Status: "Fail" },
        { SubjectID: "SUB02", SubjectName: "Science", MarksObtained: 55, MaxMarks: 100, Grade: "D", Status: "Pass" },
        { SubjectID: "SUB03", SubjectName: "English", MarksObtained: 60, MaxMarks: 100, Grade: "C", Status: "Pass" },
        { SubjectID: "SUB04", SubjectName: "Social Studies", MarksObtained: 65, MaxMarks: 100, Grade: "C", Status: "Pass" },
        { SubjectID: "SUB05", SubjectName: "Sanskrit", MarksObtained: 30, MaxMarks: 100, Grade: "F", Status: "Fail" },
      ],
    },
  ];

  // Filtering logic based on state
  const filteredStudents = studentMarks.filter((student) => {
    const matchesClass = !classFilter || student.ClassID === classFilter;
    const matchesStatus = !statusFilter || student.Status === statusFilter;
    const matchesSearch =
      !searchTerm ||
      student.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.RollNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.StudentID.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesClass && matchesStatus && matchesSearch;
  });

  const uniqueClasses = Array.from(new Set(studentMarks.map((s) => s.ClassID)));
  
  // Aggregate statistics
  const marksStats = {
    totalStudents: studentMarks.length,
    promoted: studentMarks.filter((s) => s.Status === "Promoted").length,
    detained: studentMarks.filter((s) => s.Status === "Detained").length,
    classAverage:
      Math.round(
        studentMarks.reduce((sum, s) => sum + s.Percentage, 0) /
          studentMarks.length
      ) || 0,
    toppers: studentMarks.filter((s) => s.Percentage >= 90).length,
  };

  // Helper functions for styling
  const getStatusBadge = (status: string) => {
    const statusStyles = {
      Promoted: "bg-green-100 text-green-800",
      Detained: "bg-red-100 text-red-800",
      "On Hold": "bg-yellow-100 text-yellow-800",
    };
    return statusStyles[status as keyof typeof statusStyles] || "bg-gray-100 text-gray-800";
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith("A")) return "text-green-600 font-bold";
    if (grade.startsWith("B")) return "text-blue-600 font-semibold";
    if (grade.startsWith("C")) return "text-yellow-600";
    return "text-red-600";
  };
  
  // Main component render
  return (
    <Layout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Marks & Grades</h1>
            <p className="mt-1 text-sm text-gray-600">
              Manage student performance and generate report cards.
            </p>
          </div>
          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
              Enter New Marks
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
              Export All
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
             <p className="text-sm font-medium text-gray-600">Total Students</p>
             <p className="text-2xl font-bold text-gray-900">{marksStats.totalStudents}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
             <p className="text-sm font-medium text-gray-600">Promoted</p>
             <p className="text-2xl font-bold text-green-600">{marksStats.promoted}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
             <p className="text-sm font-medium text-gray-600">Detained</p>
             <p className="text-2xl font-bold text-red-600">{marksStats.detained}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
             <p className="text-sm font-medium text-gray-600">Class Average</p>
             <p className="text-2xl font-bold text-blue-600">{marksStats.classAverage}%</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
             <p className="text-sm font-medium text-gray-600">Toppers (90%+)</p>
             <p className="text-2xl font-bold text-yellow-500">{marksStats.toppers}</p>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <input
                  type="text"
                  placeholder="Search by name, roll no..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="px-4 py-2 border border-gray-300 rounded-lg"
                />
                <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg">
                  <option value="">All Classes</option>
                  {uniqueClasses.map(cls => <option key={cls} value={cls}>{cls}</option>)}
                </select>
                <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 border border-gray-300 rounded-lg">
                  <option value="">All Status</option>
                  <option value="Promoted">Promoted</option>
                  <option value="Detained">Detained</option>
                  <option value="On Hold">On Hold</option>
                </select>
                <button
                  onClick={() => { setClassFilter(""); setStatusFilter(""); setSearchTerm(""); }}
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
                >
                  Clear Filters
                </button>
           </div>
        </div>
        
        {/* Conditional Content: Detailed View or Overview Table */}
        {selectedStudent ? (
          // Detailed Student Marksheet View
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <div>
                    <h3 className="text-xl font-bold text-gray-900">{selectedStudent.Name}'s Report Card</h3>
                    <p className="text-gray-600">Class: {selectedStudent.ClassID}-{selectedStudent.Section} | Roll No: {selectedStudent.RollNumber}</p>
                </div>
              <button onClick={() => setSelectedStudent(null)} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                ← Back to Overview
              </button>
            </div>

            {/* Overall Performance Summary */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 text-center">
                <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Total Marks</p>
                    <p className="text-lg font-bold">{selectedStudent.TotalMarks}/{selectedStudent.MaxTotalMarks}</p>
                </div>
                 <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Percentage</p>
                    <p className="text-lg font-bold">{selectedStudent.Percentage}%</p>
                </div>
                 <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Overall Grade</p>
                    <p className={`text-lg font-bold ${getGradeColor(selectedStudent.OverallGrade)}`}>{selectedStudent.OverallGrade}</p>
                </div>
                 <div className="p-4 bg-gray-50 rounded-lg">
                    <p className="text-sm text-gray-500">Status</p>
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getStatusBadge(selectedStudent.Status)}`}>
                        {selectedStudent.Status}
                    </span>
                </div>
            </div>

            {/* Subject-wise Marks Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Subject</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Marks Obtained</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Max Marks</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Result</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {selectedStudent.Subjects.map((subject) => (
                      <tr key={subject.SubjectID}>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">{subject.SubjectName}</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{subject.MarksObtained}</td>
                        <td className="px-6 py-4 text-sm text-gray-500">{subject.MaxMarks}</td>
                        <td className={`px-6 py-4 text-sm font-medium ${getGradeColor(subject.Grade)}`}>{subject.Grade}</td>
                        <td className="px-6 py-4">
                           <span className={`px-2 py-1 text-xs font-medium rounded-full ${subject.Status === "Pass" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                             {subject.Status}
                           </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
          </div>
        ) : (
          // Main Overview Table of all students
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Percentage</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Grade</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {filteredStudents.map((student) => (
                    <tr key={student.StudentID} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{student.Name}</div>
                        <div className="text-sm text-gray-500">Roll: {student.RollNumber}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{student.ClassID}-{student.Section}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{student.Percentage}%</div>
                         <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                          <div className="bg-blue-500 h-1.5 rounded-full" style={{ width: `${student.Percentage}%`}}></div>
                        </div>
                      </td>
                      <td className={`px-6 py-4 text-sm font-semibold ${getGradeColor(student.OverallGrade)}`}>
                        {student.OverallGrade}
                      </td>
                       <td className="px-6 py-4">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(student.Status)}`}>
                            {student.Status}
                        </span>
                       </td>
                      <td className="px-6 py-4 text-sm font-medium">
                        <button onClick={() => setSelectedStudent(student)} className="text-blue-600 hover:text-blue-900">
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {filteredStudents.length === 0 && (
                <div className="text-center py-12">
                     <div className="text-gray-400 text-6xl mb-4">🧑‍🎓</div>
                     <h3 className="text-lg font-semibold text-gray-900">No Student Records Found</h3>
                     <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
                </div>
            )}
          </div>
        )}
      </div>
    </Layout>
  );
}