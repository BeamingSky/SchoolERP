// notifications.tsx

import { useState } from "react";
import Layout from "../components/Layout";

// Defines the structure for a notification.
type NotificationRecord = {
  id: string;
  title: string;
  message: string;
  type: "Exam" | "Finance" | "Admission" | "Event" | "System";
  status: "Unread" | "Read";
  dateTime: string;
  priority: "High" | "Normal";
};

export default function Notifications() {
  // Initial data for notifications
  const initialNotifications: NotificationRecord[] = [
    { id: "N001", title: "Mid-Term Exam Schedule Released", message: "The schedule for the upcoming mid-term examinations for classes 9th to 12th is now available.", type: "Exam", status: "Unread", dateTime: "2025-09-07T09:00:00.000Z", priority: "High" },
    { id: "N002", title: "Final Fee Reminder for August", message: "This is a final reminder to clear any outstanding dues for the month of August by September 10th.", type: "Finance", status: "Read", dateTime: "2025-09-05T14:30:00.000Z", priority: "Normal" },
    { id: "N003", title: "New Admission Window Opening", message: "The admission portal for the next academic session will open on September 15th.", type: "Admission", status: "Unread", dateTime: "2025-09-04T11:00:00.000Z", priority: "Normal" },
    { id: "N004", title: "Annual Sports Day Meeting", message: "A meeting for all parents regarding the Annual Sports Day will be held on September 12th.", type: "Event", status: "Read", dateTime: "2025-09-03T18:00:00.000Z", priority: "Normal" },
    { id: "N005", title: "System Maintenance Scheduled", message: "The school portal will be down for scheduled maintenance tonight from 11 PM to 2 AM.", type: "System", status: "Unread", dateTime: "2025-09-07T12:00:00.000Z", priority: "High" },
  ];

  // State management
  const [notifications, setNotifications] = useState<NotificationRecord[]>(initialNotifications);
  const [typeFilter, setTypeFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Filtering logic
  const filteredNotifications = notifications.filter(n =>
    (!typeFilter || n.type === typeFilter) &&
    (!statusFilter || n.status === statusFilter) &&
    (!searchTerm || n.title.toLowerCase().includes(searchTerm.toLowerCase()) || n.message.toLowerCase().includes(searchTerm.toLowerCase()))
  ).sort((a, b) => new Date(b.dateTime).getTime() - new Date(a.dateTime).getTime());

  // Statistics
  const notificationStats = {
    total: notifications.length,
    unread: notifications.filter(n => n.status === "Unread").length,
    highPriority: notifications.filter(n => n.priority === "High" && n.status === "Unread").length,
  };

  // Helper functions
  const getTypeVisuals = (type: NotificationRecord['type']) => {
    const visuals = {
      Exam: { icon: "📝", color: "border-blue-500" },
      Finance: { icon: "💰", color: "border-green-500" },
      Admission: { icon: "📨", color: "border-purple-500" },
      Event: { icon: "🎉", color: "border-yellow-500" },
      System: { icon: "⚙️", color: "border-gray-500" },
    };
    return visuals[type];
  };

  const formatRelativeTime = (dateTime: string) => {
    const now = new Date();
    const past = new Date(dateTime);
    const diffInSeconds = Math.floor((now.getTime() - past.getTime()) / 1000);

    if (diffInSeconds < 60) return `${diffInSeconds} seconds ago`;
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hours ago`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays === 1) return `Yesterday`;
    if (diffInDays < 7) return `${diffInDays} days ago`;
    
    return past.toLocaleDateString("en-IN", { day: 'numeric', month: 'short', year: 'numeric' });
  };
  
  // State update handlers
  const handleToggleStatus = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, status: n.status === 'Read' ? 'Unread' : 'Read' } : n));
  };
  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, status: 'Read' })));
  };
  const handleClearAll = () => {
    setNotifications([]);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Notification Center</h1>
            <p className="mt-1 text-sm text-gray-600">View important announcements and alerts.</p>
          </div>
          <div className="mt-4 lg:mt-0 flex flex-col sm:flex-row gap-3">
            <button onClick={handleMarkAllRead} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
              Mark all as read
            </button>
            <button onClick={handleClearAll} className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
              Clear All
            </button>
          </div>
        </div>
        
        {/* Statistics Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-xl shadow-sm border p-4"><p className="text-sm text-gray-600">Total</p><p className="text-2xl font-bold">{notificationStats.total}</p></div>
          <div className="bg-white rounded-xl shadow-sm border p-4"><p className="text-sm text-gray-600">Unread</p><p className="text-2xl font-bold text-blue-600">{notificationStats.unread}</p></div>
          <div className="bg-white rounded-xl shadow-sm border p-4"><p className="text-sm text-gray-600">High Priority</p><p className="text-2xl font-bold text-red-600">{notificationStats.highPriority}</p></div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
               <input type="text" placeholder="Search notifications..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="px-4 py-2 border rounded-lg"/>
               <select value={typeFilter} onChange={(e) => setTypeFilter(e.target.value)} className="px-4 py-2 border rounded-lg">
                  <option value="">All Types</option>
                  {Array.from(new Set(initialNotifications.map(n => n.type))).map(type => <option key={type} value={type}>{type}</option>)}
               </select>
               <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-4 py-2 border rounded-lg">
                  <option value="">All Status</option><option value="Unread">Unread</option><option value="Read">Read</option>
               </select>
               <button onClick={() => { setTypeFilter(""); setStatusFilter(""); setSearchTerm(""); }} className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700">Clear</button>
            </div>
        </div>
        
        {/* Notifications List */}
        <div className="space-y-4">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map(n => (
              <div key={n.id} className={`bg-white rounded-lg shadow-sm border-l-4 ${getTypeVisuals(n.type).color} flex items-start gap-4 p-4 transition-all hover:shadow-md`}>
                {n.status === 'Unread' && <div className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full mt-1.5 animate-pulse"></div>}
                <div className="flex-shrink-0 text-xl">{getTypeVisuals(n.type).icon}</div>
                <div className="flex-grow">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold text-gray-800">{n.title}</h3>
                      <p className="text-sm text-gray-600 mt-1">{n.message}</p>
                    </div>
                    <div className="text-xs text-gray-500 whitespace-nowrap ml-4">{formatRelativeTime(n.dateTime)}</div>
                  </div>
                  <div className="mt-3">
                     <button onClick={() => handleToggleStatus(n.id)} className="text-sm font-medium text-blue-600 hover:text-blue-800">
                        Mark as {n.status === 'Read' ? 'Unread' : 'Read'}
                     </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 bg-white rounded-xl shadow-sm border">
                <div className="text-gray-400 text-6xl mb-4">📭</div>
                <h3 className="text-lg font-semibold text-gray-900">All Caught Up!</h3>
                <p className="text-gray-500">There are no new notifications matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}