// school.tsx

import { useState } from "react";
import Layout from "../components/Layout";

// Defines the structure for the school's profile data.
type SchoolProfile = {
  name: string;
  logoUrl: string;
  address: string;
  email: string;
  phone: string;
  website: string;
  principalName: string;
  affiliationNumber: string;
  academicYear: string;
  missionStatement: string;
  totalStudents: number;
  totalTeachers: number;
  totalClasses: number;
};

export default function School() {
  // Initial school profile data
  const initialProfile: SchoolProfile = {
    name: "Shri Vinayak International School",
    logoUrl: "https://via.placeholder.com/150", // Placeholder for school logo
    address: "123, Vinayak Marg, Ajmer, Rajasthan, 305001",
    email: "contact@shrivinayak.edu.in",
    phone: "+91-145-2000123",
    website: "www.shrivinayak.edu.in",
    principalName: "Dr. Sunita Sharma",
    affiliationNumber: "CBSE/AFF/1730001",
    academicYear: "2025-2026",
    missionStatement: "To foster a learning environment that encourages critical thinking, creativity, and a commitment to lifelong learning.",
    totalStudents: 624,
    totalTeachers: 35,
    totalClasses: 22,
  };

  // State management for edit mode and form data
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState<SchoolProfile>(initialProfile);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProfile(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    // In a real app, you would save the data to a server here.
    console.log("Saving data:", profile);
    setIsEditing(false);
  };
  
  const handleCancel = () => {
    setProfile(initialProfile); // Revert changes
    setIsEditing(false);
  };

  return (
    <Layout>
      <div className="space-y-6">
        {/* Header Section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">School Profile & Settings</h1>
            <p className="mt-1 text-sm text-gray-600">
              View and manage your institution's core details.
            </p>
          </div>
          <div className="mt-4 lg:mt-0 flex items-center gap-3">
            {isEditing ? (
              <>
                <button onClick={handleCancel} className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50">
                  Cancel
                </button>
                <button onClick={handleSaveChanges} className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700">
                  Save Changes
                </button>
              </>
            ) : (
              <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-gray-800 text-white text-sm font-medium rounded-lg hover:bg-gray-900">
                Edit Profile
              </button>
            )}
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: General Information */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">General Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <InfoField label="School Name" name="name" value={profile.name} isEditing={isEditing} onChange={handleInputChange} />
                <InfoField label="Principal's Name" name="principalName" value={profile.principalName} isEditing={isEditing} onChange={handleInputChange} />
                <InfoField label="Affiliation No." name="affiliationNumber" value={profile.affiliationNumber} isEditing={isEditing} onChange={handleInputChange} />
                <InfoField label="Academic Year" name="academicYear" value={profile.academicYear} isEditing={isEditing} onChange={handleInputChange} />
              </div>
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-500">Mission Statement</label>
                {isEditing ? (
                  <textarea name="missionStatement" value={profile.missionStatement} onChange={handleInputChange} rows={3} className="mt-1 w-full p-2 border rounded-md"/>
                ) : (
                  <p className="text-gray-800 mt-1 italic">"{profile.missionStatement}"</p>
                )}
              </div>
            </div>
             <div className="bg-white rounded-xl shadow-sm border p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Details</h3>
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                   <InfoField label="Email Address" name="email" value={profile.email} isEditing={isEditing} onChange={handleInputChange} icon="📧" />
                   <InfoField label="Phone Number" name="phone" value={profile.phone} isEditing={isEditing} onChange={handleInputChange} icon="📞" />
                   <InfoField label="Website" name="website" value={profile.website} isEditing={isEditing} onChange={handleInputChange} icon="🌐" />
                   <InfoField label="Address" name="address" value={profile.address} isEditing={isEditing} onChange={handleInputChange} icon="📍" />
                </div>
            </div>
          </div>

          {/* Right Column: Logo and Stats */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm border p-6 text-center">
              <img src={profile.logoUrl} alt="School Logo" className="w-24 h-24 mx-auto rounded-full object-cover mb-4 ring-2 ring-gray-200" />
              <h4 className="font-semibold text-gray-800">{profile.name}</h4>
              {isEditing && <button className="mt-3 text-sm text-blue-600 hover:text-blue-800">Upload New Logo</button>}
            </div>
            <div className="bg-white rounded-xl shadow-sm border p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Key Statistics</h3>
              <div className="space-y-3">
                 <StatCard label="Total Students" value={profile.totalStudents} icon="🧑‍🎓" />
                 <StatCard label="Total Teachers" value={profile.totalTeachers} icon="👩‍🏫" />
                 <StatCard label="Total Classes" value={profile.totalClasses} icon="🏫" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

// Sub-component for displaying information fields
const InfoField = ({ label, name, value, isEditing, onChange, icon }: any) => (
  <div>
    <label className="block text-sm font-medium text-gray-500">{label}</label>
    {isEditing ? (
      <input type="text" name={name} value={value} onChange={onChange} className="mt-1 w-full p-2 border rounded-md" />
    ) : (
      <p className="text-gray-800 font-medium flex items-center gap-2 mt-1">{icon && <span className="text-lg">{icon}</span>}{value}</p>
    )}
  </div>
);

// Sub-component for displaying statistic cards
const StatCard = ({ label, value, icon }: any) => (
  <div className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
    <div className="text-2xl">{icon}</div>
    <div>
      <p className="text-xl font-bold text-gray-900">{value}</p>
      <p className="text-sm text-gray-600">{label}</p>
    </div>
  </div>
);