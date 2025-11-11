"use client";

import React, { useState, useEffect } from "react";
import { User, Edit2, Save, X, Camera } from "lucide-react";
import { useAuthContext } from "@/lib/context/AuthContext";

const Profile = () => {
  const { user } = useAuthContext();
  const [isEditing, setIsEditing] = useState(false);
  
  // Initialize profile data from Firebase user
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    description: "",
    photoURL: ""
  });

  const [editedData, setEditedData] = useState(profileData);

  // Update profile data when user changes
  useEffect(() => {
    if (user) {
      const userData = {
        name: user.displayName || "User",
        email: user.email || "",
        description: "", // TODO: Fetch from Firestore using user.uid
        photoURL: user.photoURL || ""
      };
      setProfileData(userData);
      setEditedData(userData);
    }
  }, [user]);

  const handleSave = async () => {
    // TODO: Update Firebase user profile and Firestore
    console.log('Updating profile for user:', user?.uid);
    console.log('New data:', editedData);
    
    setProfileData(editedData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedData(profileData);
    setIsEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Profile</h1>
        <p className="text-gray-600 mt-1">Manage your account information</p>
      </div>

      {/* Profile Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        {/* Cover Photo */}
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600 relative">
          {isEditing && (
            <button className="absolute top-4 right-4 bg-white/90 hover:bg-white text-gray-700 px-3 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors">
              <Camera size={16} />
              Change Cover
            </button>
          )}
        </div>

        {/* Profile Info */}
        <div className="px-6 pb-6">
          {/* Avatar and Edit Button */}
          <div className="flex justify-between items-start -mt-16 mb-4">
            <div className="relative">
              <div className="w-32 h-32 bg-white rounded-full border-4 border-white shadow-lg flex items-center justify-center overflow-hidden">
                {profileData.photoURL ? (
                  <img 
                    src={profileData.photoURL} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User size={48} className="text-indigo-600" />
                )}
              </div>
              {isEditing && (
                <button className="absolute bottom-2 right-2 bg-indigo-600 hover:bg-indigo-700 text-white p-2 rounded-full shadow-lg transition-colors">
                  <Camera size={16} />
                </button>
              )}
            </div>

            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="mt-4 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
              >
                <Edit2 size={16} />
                Edit Profile
              </button>
            ) : (
              <div className="mt-4 flex gap-2">
                <button
                  onClick={handleCancel}
                  className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
                >
                  <X size={16} />
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium flex items-center gap-2 transition-colors"
                >
                  <Save size={16} />
                  Save Changes
                </button>
              </div>
            )}
          </div>

          {/* Name - Always visible (from Firebase) */}
          <div className="mt-4 space-y-4">
            {!isEditing && (
              <h2 className="text-2xl font-bold text-gray-900">{profileData.name}</h2>
            )}

            {isEditing && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Name</label>
                <input
                  type="text"
                  value={editedData.name}
                  onChange={(e) => setEditedData({ ...editedData, name: e.target.value })}
                  placeholder="Enter your name"
                  className="text-2xl font-bold text-gray-900 border-b-2 border-indigo-600 focus:outline-none w-full"
                />
              </div>
            )}

            {/* Email - Always visible (from Firebase) */}
            <div>
              {isEditing && <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>}
              {isEditing ? (
                <input
                  type="email"
                  value={editedData.email}
                  onChange={(e) => setEditedData({ ...editedData, email: e.target.value })}
                  placeholder="Enter your email"
                  className="w-full text-gray-700 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                  disabled
                  title="Email cannot be changed"
                />
              ) : (
                <p className="text-gray-600">{profileData.email}</p>
              )}
            </div>

            {/* User ID Display (Read-only) */}
            {!isEditing && user?.uid && (
              <div className="mt-2">
                <p className="text-xs text-gray-400">User ID: {user.uid.substring(0, 20)}...</p>
              </div>
            )}

            {/* Description - Only visible when editing or when it has content */}
            {(isEditing || profileData.description) && (
              <div>
                {isEditing && <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>}
                {isEditing ? (
                  <textarea
                    value={editedData.description}
                    onChange={(e) => setEditedData({ ...editedData, description: e.target.value })}
                    placeholder="Tell us about yourself..."
                    className="w-full text-gray-600 border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-600"
                    rows={4}
                  />
                ) : (
                  <div className="mt-4">
                    <h3 className="text-sm font-medium text-gray-700 mb-2">About</h3>
                    <p className="text-gray-600">{profileData.description}</p>
                  </div>
                )}
              </div>
            )}

            {/* Show message when no description and not editing */}
            {!isEditing && !profileData.description && (
              <div className="mt-4 p-4 bg-gray-50 rounded-lg border border-gray-200">
                <p className="text-gray-500 text-sm text-center">
                  Click "Edit Profile" to add a description about yourself
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;