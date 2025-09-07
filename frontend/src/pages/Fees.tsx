// fees.tsx

import { useState } from "react";
import Layout from "../components/Layout";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

// Defines the structure for a single fee record.
type FeeRecord = {
  FeeID: string;
  StudentID: string;
  StudentName: string;
  ClassID: string;
  Section: string;
  TotalFee: number;
  AmountPaid: number;
  DueDate: string;
  Status: "Paid" | "Partial" | "Pending";
};

export default function Fees() {
  const [classFilter, setClassFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Expanded and more detailed sample data
  const feesData: FeeRecord[] = [
    { FeeID: "F2025001", StudentID: "S10A01", StudentName: "Aarav Sharma", ClassID: "10th", Section: "A", TotalFee: 50000, AmountPaid: 50000, DueDate: "2025-08-15", Status: "Paid" },
    { FeeID: "F2025002", StudentID: "S10A02", StudentName: "Priya Patel", ClassID: "10th", Section: "A", TotalFee: 50000, AmountPaid: 25000, DueDate: "2025-08-15", Status: "Partial" },
    { FeeID: "F2025003", StudentID: "S10B03", StudentName: "Rohit Kumar", ClassID: "10th", Section: "B", TotalFee: 50000, AmountPaid: 0, DueDate: "2025-08-15", Status: "Pending" },
    { FeeID: "F2025004", StudentID: "S09A04", StudentName: "Ananya Singh", ClassID: "9th", Section: "A", TotalFee: 45000, AmountPaid: 45000, DueDate: "2025-08-15", Status: "Paid" },
    { FeeID: "F2025005", StudentID: "S09B05", StudentName: "Vikram Yadav", ClassID: "9th", Section: "B", TotalFee: 45000, AmountPaid: 10000, DueDate: "2025-08-15", Status: "Partial" },
    { FeeID: "F2025006", StudentID: "S09B06", StudentName: "Sneha Gupta", ClassID: "9th", Section: "B", TotalFee: 45000, AmountPaid: 0, DueDate: "2025-09-20", Status: "Pending" },
    { FeeID: "F2025007", StudentID: "S11C07", StudentName: "Rohan Mehra", ClassID: "11th", Section: "C", TotalFee: 65000, AmountPaid: 65000, DueDate: "2025-08-20", Status: "Paid" },
  ];

  // Filtering logic
  const filteredFees = feesData.filter(record => 
    (!classFilter || record.ClassID === classFilter) &&
    (!statusFilter || record.Status === statusFilter) &&
    (!searchTerm || record.StudentName.toLowerCase().includes(searchTerm.toLowerCase()) || record.StudentID.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const uniqueClasses = Array.from(new Set(feesData.map(f => f.ClassID)));

  // Calculate aggregate financial statistics
  const feeStats = {
    totalReceivable: feesData.reduce((sum, f) => sum + f.TotalFee, 0),
    totalCollected: feesData.reduce((sum, f) => sum + f.AmountPaid, 0),
    get totalPending() {
      return this.totalReceivable - this.totalCollected;
    },
    get collectionRate() {
      return this.totalReceivable > 0 ? Math.round((this.totalCollected / this.totalReceivable) * 100) : 0;
    }
  };
  
  // Data for the summary chart
  const summaryData = [
    { name: "Paid", value: feesData.filter(f => f.Status === "Paid").length, color: "#16a34a" },
    { name: "Partial", value: feesData.filter(f => f.Status === "Partial").length, color: "#f59e0b" },
    { name: "Pending", value: feesData.filter(f => f.Status === "Pending").length, color: "#dc2626" },
  ];

  // Helper functions for formatting and styling
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(amount);
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      Paid: "bg-green-100 text-green-800",
      Partial: "bg-yellow-100 text-yellow-800",
      Pending: "bg-red-100 text-red-800",
    };
    return styles[status as keyof typeof styles] || "bg-gray-100 text-gray-800";
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Fee Management</h1>
            <p className="mt-1 text-sm text-gray-600">Track payments, manage invoices, and send reminders.</p>
          </div>
          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
            <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
              Generate Invoice
            </button>
            <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
              Export Records
            </button>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Total Collection</p>
            <p className="text-2xl font-bold text-green-600">{formatCurrency(feeStats.totalCollected)}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Pending Dues</p>
            <p className="text-2xl font-bold text-red-600">{formatCurrency(feeStats.totalPending)}</p>
          </div>
           <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Total Receivable</p>
            <p className="text-2xl font-bold text-gray-900">{formatCurrency(feeStats.totalReceivable)}</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border p-4">
            <p className="text-sm font-medium text-gray-600">Collection Rate</p>
            <p className="text-2xl font-bold text-blue-600">{feeStats.collectionRate}%</p>
          </div>
        </div>
        
        {/* Filters and Chart Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-1 bg-white rounded-xl shadow-sm border p-6">
                 <h3 className="text-lg font-semibold mb-4">Filters</h3>
                 <div className="space-y-4">
                     <input
                      type="text"
                      placeholder="Search by name or ID..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full px-4 py-2 border rounded-lg"
                    />
                    <select value={classFilter} onChange={(e) => setClassFilter(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                      <option value="">All Classes</option>
                      {uniqueClasses.map(cls => <option key={cls} value={cls}>{cls}</option>)}
                    </select>
                    <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                      <option value="">All Status</option>
                      <option value="Paid">Paid</option>
                      <option value="Partial">Partial</option>
                      <option value="Pending">Pending</option>
                    </select>
                    <button onClick={() => { setClassFilter(""); setStatusFilter(""); setSearchTerm(""); }} className="w-full px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">
                      Clear Filters
                    </button>
                 </div>
            </div>
            <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border p-6">
                <h3 className="text-lg font-semibold mb-4">Payment Status Summary</h3>
                 <ResponsiveContainer width="100%" height={250}>
                   <BarChart data={summaryData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                     <XAxis dataKey="name" stroke="#6b7280" fontSize={12} />
                     <YAxis allowDecimals={false} stroke="#6b7280" fontSize={12} />
                     <Tooltip cursor={{ fill: 'rgba(243, 244, 246, 0.5)' }} contentStyle={{ borderRadius: '0.5rem', borderColor: '#e5e7eb' }} />
                     <Bar dataKey="value">
                        {summaryData.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                     </Bar>
                   </BarChart>
                 </ResponsiveContainer>
            </div>
        </div>

        {/* Fees Table */}
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Class</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Fee</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Amount Paid</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredFees.map(record => {
                  const pendingAmount = record.TotalFee - record.AmountPaid;
                  const paymentProgress = (record.AmountPaid / record.TotalFee) * 100;

                  return (
                    <tr key={record.FeeID} className="hover:bg-gray-50">
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{record.StudentName}</div>
                        <div className="text-sm text-gray-500">{record.StudentID}</div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{record.ClassID}-{record.Section}</td>
                      <td className="px-6 py-4 text-sm font-medium text-gray-800">{formatCurrency(record.TotalFee)}</td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900">{formatCurrency(record.AmountPaid)}</div>
                        <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                          <div className={`h-1.5 rounded-full ${record.Status === 'Paid' ? 'bg-green-500' : 'bg-yellow-500'}`} style={{ width: `${paymentProgress}%`}}></div>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">{record.DueDate}</td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusBadge(record.Status)}`}>
                            {record.Status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-medium space-x-3">
                         <button className="text-blue-600 hover:text-blue-900">Details</button>
                         {record.Status !== 'Paid' && <button className="text-purple-600 hover:text-purple-900">Reminder</button>}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
            {filteredFees.length === 0 && (
                <div className="text-center py-12">
                     <div className="text-gray-400 text-6xl mb-4">💸</div>
                     <h3 className="text-lg font-semibold text-gray-900">No Records Found</h3>
                     <p className="text-gray-500">Try adjusting your search or filter criteria.</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
}