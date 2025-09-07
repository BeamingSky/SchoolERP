import { useState } from "react";
import Layout from "../components/Layout";

type Student = {
  StudentID: string;
  Name: string;
  RollNumber: string;
  ClassID: string;
  Section: string;
  DOB: string;
  Gender: string;
  Address: string;
  ParentName: string;
  ParentContact: string;
  AdmissionID: string;
};

export default function Students() {
  const [students, setStudents] = useState<Student[]>([]);
  const [form, setForm] = useState<Student>({
    StudentID: "",
    Name: "",
    RollNumber: "",
    ClassID: "",
    Section: "",
    DOB: "",
    Gender: "",
    Address: "",
    ParentName: "",
    ParentContact: "",
    AdmissionID: "",
  });
  const [editingId, setEditingId] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      setStudents((prev) =>
        prev.map((s) => (s.StudentID === editingId ? { ...form } : s))
      );
      setEditingId(null);
    } else {
      setStudents((prev) => [
        ...prev,
        { ...form, StudentID: `S${prev.length + 1}` },
      ]);
    }
    setForm({
      StudentID: "",
      Name: "",
      RollNumber: "",
      ClassID: "",
      Section: "",
      DOB: "",
      Gender: "",
      Address: "",
      ParentName: "",
      ParentContact: "",
      AdmissionID: "",
    });
  };

  const handleEdit = (student: Student) => {
    setForm(student);
    setEditingId(student.StudentID);
  };

  const handleDelete = (id: string) => {
    setStudents((prev) => prev.filter((s) => s.StudentID !== id));
  };

  return (
    <Layout>
      <div className="px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-semibold mb-4">Students</h2>

        {/* Form */}
        <div className="mb-6 p-4 sm:p-6 bg-white shadow rounded-lg">
          <h3 className="text-lg font-semibold mb-4">
            {editingId ? "Edit Student" : "Add New Student"}
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Personal Information Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name *
                </label>
                <input
                  placeholder="Enter student name"
                  value={form.Name}
                  onChange={(e) => setForm({ ...form, Name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Roll Number *
                </label>
                <input
                  placeholder="Enter roll number"
                  value={form.RollNumber}
                  onChange={(e) =>
                    setForm({ ...form, RollNumber: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date of Birth *
                </label>
                <input
                  type="date"
                  value={form.DOB}
                  onChange={(e) => setForm({ ...form, DOB: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            {/* Academic Information Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Class ID *
                </label>
                <input
                  placeholder="Enter class ID"
                  value={form.ClassID}
                  onChange={(e) =>
                    setForm({ ...form, ClassID: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Section *
                </label>
                <input
                  placeholder="Enter section"
                  value={form.Section}
                  onChange={(e) =>
                    setForm({ ...form, Section: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender *
                </label>
                <select
                  value={form.Gender}
                  onChange={(e) => setForm({ ...form, Gender: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Contact Information Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Address *
                </label>
                <textarea
                  placeholder="Enter full address"
                  value={form.Address}
                  onChange={(e) =>
                    setForm({ ...form, Address: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  required
                />
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Parent Name *
                  </label>
                  <input
                    placeholder="Enter parent/guardian name"
                    value={form.ParentName}
                    onChange={(e) =>
                      setForm({ ...form, ParentName: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Parent Contact *
                  </label>
                  <input
                    placeholder="Enter contact number"
                    value={form.ParentContact}
                    onChange={(e) =>
                      setForm({ ...form, ParentContact: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Admission ID *
                </label>
                <input
                  placeholder="Enter admission ID"
                  value={form.AdmissionID}
                  onChange={(e) =>
                    setForm({ ...form, AdmissionID: e.target.value })
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>
            </div>

            <div className="pt-4">
              <button
                type="submit"
                className="w-full sm:w-auto bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors duration-200 font-medium"
              >
                {editingId ? "Update Student" : "Add Student"}
              </button>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null);
                    setForm({
                      StudentID: "",
                      Name: "",
                      RollNumber: "",
                      ClassID: "",
                      Section: "",
                      DOB: "",
                      Gender: "",
                      Address: "",
                      ParentName: "",
                      ParentContact: "",
                      AdmissionID: "",
                    });
                  }}
                  className="w-full sm:w-auto sm:ml-4 mt-2 sm:mt-0 bg-gray-500 text-white px-6 py-2 rounded-md hover:bg-gray-600 transition-colors duration-200 font-medium"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Students List */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 sm:px-6 py-4 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900">
              Students List ({students.length})
            </h3>
          </div>

          {students.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-gray-400 text-6xl mb-4">👥</div>
              <p className="text-gray-500 text-lg">No students added yet</p>
              <p className="text-gray-400 text-sm mt-2">
                Add your first student using the form above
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
                        Student Info
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Academic
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Personal
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Parent Contact
                      </th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {students.map((student) => (
                      <tr key={student.StudentID} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">
                              {student.Name}
                            </div>
                            <div className="text-sm text-gray-500">
                              ID: {student.StudentID}
                            </div>
                            <div className="text-sm text-gray-500">
                              Roll: {student.RollNumber}
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            Class: {student.ClassID}
                          </div>
                          <div className="text-sm text-gray-500">
                            Section: {student.Section}
                          </div>
                          <div className="text-sm text-gray-500">
                            Admission: {student.AdmissionID}
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="text-sm text-gray-900">
                            DOB: {student.DOB}
                          </div>
                          <div className="text-sm text-gray-500">
                            Gender: {student.Gender}
                          </div>
                          <div className="text-sm text-gray-500 max-w-xs truncate">
                            {student.Address}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">
                            {student.ParentName}
                          </div>
                          <div className="text-sm text-gray-500">
                            {student.ParentContact}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                          <button
                            onClick={() => handleEdit(student)}
                            className="bg-yellow-400 hover:bg-yellow-500 px-3 py-1 rounded text-white transition-colors duration-200"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(student.StudentID)}
                            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white transition-colors duration-200"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="lg:hidden">
                {students.map((student) => (
                  <div
                    key={student.StudentID}
                    className="border-b border-gray-200 last:border-b-0"
                  >
                    <div className="p-4 space-y-3">
                      {/* Header */}
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-semibold text-gray-900 text-lg">
                            {student.Name}
                          </h4>
                          <p className="text-sm text-gray-500">
                            Roll: {student.RollNumber}
                          </p>
                        </div>
                        <div className="flex space-x-2">
                          <button
                            onClick={() => handleEdit(student)}
                            className="bg-yellow-400 hover:bg-yellow-500 px-3 py-1 rounded text-white text-sm transition-colors duration-200"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => handleDelete(student.StudentID)}
                            className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-white text-sm transition-colors duration-200"
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      {/* Details Grid */}
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>
                          <span className="font-medium text-gray-700">
                            Class:
                          </span>
                          <span className="ml-1 text-gray-600">
                            {student.ClassID}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">
                            Section:
                          </span>
                          <span className="ml-1 text-gray-600">
                            {student.Section}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">
                            DOB:
                          </span>
                          <span className="ml-1 text-gray-600">
                            {student.DOB}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">
                            Gender:
                          </span>
                          <span className="ml-1 text-gray-600">
                            {student.Gender}
                          </span>
                        </div>
                        <div className="col-span-2">
                          <span className="font-medium text-gray-700">
                            Address:
                          </span>
                          <span className="ml-1 text-gray-600">
                            {student.Address}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">
                            Parent:
                          </span>
                          <span className="ml-1 text-gray-600">
                            {student.ParentName}
                          </span>
                        </div>
                        <div>
                          <span className="font-medium text-gray-700">
                            Contact:
                          </span>
                          <span className="ml-1 text-gray-600">
                            {student.ParentContact}
                          </span>
                        </div>
                        <div className="col-span-2">
                          <span className="font-medium text-gray-700">
                            Admission ID:
                          </span>
                          <span className="ml-1 text-gray-600">
                            {student.AdmissionID}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
