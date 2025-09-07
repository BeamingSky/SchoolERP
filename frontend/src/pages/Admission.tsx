// admissions.tsx

import { useState } from "react";
import Layout from "../components/Layout";

// Defines the structure for a single admission application.
type AdmissionRecord = {
  ApplicationID: string;
  StudentName: string;
  AppliedForClass: string;
  DateOfBirth: string;
  Gender: "Male" | "Female" | "Other";
  ParentName: string;
  ContactNumber: string;
  ApplicationDate: string;
  Status: "Pending" | "Under Review" | "Interview Scheduled" | "Confirmed" | "Rejected";
};

export default function Admissions() {
  const [classFilter, setClassFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // More detailed mock data
  const admissionsData: AdmissionRecord[] = [
    { ApplicationID: "ADM25-001", StudentName: "Aarav Sharma", AppliedForClass: "10th", DateOfBirth: "2012-05-10", Gender: "Male", ParentName: "Mr. Rakesh Sharma", ContactNumber: "+91-9876543210", ApplicationDate: "2025-03-15", Status: "Confirmed" },
    { ApplicationID: "ADM25-002", StudentName: "Riya Verma", AppliedForClass: "10th", DateOfBirth: "2012-08-21", Gender: "Female", ParentName: "Mr. Sunil Verma", ContactNumber: "+91-9876543211", ApplicationDate: "2025-03-18", Status: "Interview Scheduled" },
    { ApplicationID: "ADM25-003", StudentName: "Kabir Singh", AppliedForClass: "10th", DateOfBirth: "2012-11-05", Gender: "Male", ParentName: "Mr. Alok Singh", ContactNumber: "+91-9876543212", ApplicationDate: "2025-03-20", Status: "Confirmed" },
    { ApplicationID: "ADM25-004", StudentName: "Sneha Gupta", AppliedForClass: "9th", DateOfBirth: "2013-02-14", Gender: "Female", ParentName: "Mr. Deepak Gupta", ContactNumber: "+91-9876543213", ApplicationDate: "2025-03-21", Status: "Under Review" },
    { ApplicationID: "ADM25-005", StudentName: "Arjun Reddy", AppliedForClass: "9th", DateOfBirth: "2013-04-30", Gender: "Male", ParentName: "Mr. Pavan Reddy", ContactNumber: "+91-9876543214", ApplicationDate: "2025-03-22", Status: "Pending" },
    { ApplicationID: "ADM25-006", StudentName: "Meera Desai", AppliedForClass: "11th", DateOfBirth: "2011-07-19", Gender: "Female", ParentName: "Mrs. Anjali Desai", ContactNumber: "+91-9876543215", ApplicationDate: "2025-03-25", Status: "Rejected" },
    { ApplicationID: "ADM25-007", StudentName: "Rohan Mehra", AppliedForClass: "11th", DateOfBirth: "2011-09-01", Gender: "Male", ParentName: "Mr. Vijay Mehra", ContactNumber: "+91-9876543216", ApplicationDate: "2025-03-28", Status: "Confirmed" },
  ];

  // Filtering logic
  const filteredAdmissions = admissionsData.filter(a => 
    (!classFilter || a.AppliedForClass === classFilter) &&
    (!statusFilter || a.Status === statusFilter) &&
    (!searchTerm || a.StudentName.toLowerCase().includes(searchTerm.toLowerCase()) || a.ApplicationID.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const uniqueClasses = Array.from(new Set(admissionsData.map(a => a.AppliedForClass)));
  
  // Calculate aggregate admission statistics
  const admissionStats = {
    total: admissionsData.length,
    confirmed: admissionsData.filter(a => a.Status === "Confirmed").length,
    pending: admissionsData.filter(a => ["Pending", "Under Review", "Interview Scheduled"].includes(a.Status)).length,
    get conversionRate() {
      return this.total > 0 ? Math.round((this.confirmed / this.total) * 100) : 0;
    }
  };

  // Helper functions for formatting and styling
  const getStatusBadge = (status: string) => {
    const styles = {
      Confirmed: "bg-green-100 text-green-800",
      "Interview Scheduled": "bg-blue-100 text-blue-800",
      "Under Review": "bg-purple-100 text-purple-800",
      Pending: "bg-yellow-100 text-yellow-800",
      Rejected: "bg-red-100 text-red-800",
    };
    return styles[status as keyof typeof styles] || "bg-gray-100 text-gray-800";
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: 'numeric', month: 'short', year: 'numeric'
    });
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admissions Dashboard</h1>
            <p className="mt-1 text-sm text-gray-600">Review and manage new student applications.</p>
          </div>
          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
              New Application
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
              Export Data
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Total Applications</p>
            <p className="text-2xl font-bold text-gray-900">{admissionStats.total}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Confirmed</p>
            <p className="text-2xl font-bold text-green-600">{admissionStats.confirmed}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Pending Review</p>
            <p className="text-2xl font-bold text-yellow-600">{admissionStats.pending}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
            <p className="text-2xl font-bold text-blue-600">{admissionStats.conversionRate}%</p>
          </div>
        </div>
        
        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search by name, ID..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="px-4 py-2 border rounded-lg"
            />
            <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="px-4 py-2 border rounded-lg">
              <option value="">All Classes</option>
              {uniqueClasses.map(cls => <option key={cls} value={cls}>{cls}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 border rounded-lg">
              <option value="">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Under Review">Under Review</option>
              <option value="Interview Scheduled">Interview Scheduled</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Rejected">Rejected</option>
            </select>
            <button
              onClick={() => { setClassFilter(""); setStatusFilter(""); setSearchTerm(""); }}
              className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Admissions Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Applicant Details</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class Applied</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Application Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAdmissions.map(a => (
                  <tr key={a.ApplicationID} className="hover:bg-gray-50">
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">{a.StudentName}</div>
                      <div className="text-sm text-gray-500">{a.ApplicationID} | {a.ContactNumber}</div>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">{a.AppliedForClass}</td>
                    <td className="px-6 py-4 text-sm text-gray-700">{formatDate(a.ApplicationDate)}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(a.Status)}`}>
                          {a.Status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-medium whitespace-nowrap">
                        <div className="flex items-center gap-3">
                           <button className="text-blue-600 hover:text-blue-900">View</button>
                           {a.Status === "Pending" && <button className="text-purple-600 hover:text-purple-900">Review</button>}
                           {a.Status === "Under Review" && <button className="text-indigo-600 hover:text-indigo-900">Schedule Interview</button>}
                           {a.Status === "Interview Scheduled" && <button className="text-green-600 hover:text-green-900">Confirm</button>}
                        </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredAdmissions.length === 0 && (
                <div className="text-center py-12">
                     <div className="text-gray-400 text-6xl mb-4">📝</div>
                     <h3 className="text-lg font-semibold text-gray-900">No Applications Found</h3>
                     <p className="text-gray-500">Try adjusting your search or filter criteria, or start by adding a new application.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}