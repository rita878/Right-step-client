/* eslint-disable react-hooks/rules-of-hooks */
import { useContext, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import bgImg from "../assets/Studying-bro.svg";
import BackgroundDesign from "../components/BackgroundDesign";
import { AuthContext } from "../Provider/AuthProvider";
import { toast } from "sonner";
import axios from "axios"; 


const Profile = () => {
  const { user, loading, logOut } = useContext(AuthContext);
  const [userInfo, setUserInfo] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const { register, handleSubmit, setValue } = useForm();

  if (loading) {
    return (
      <p className="text-yellow-500 font-medium text-center m-5">Loading...</p>
    );
  }

  const email = user ? user.email : "No email found";

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const response = await axios.get(
          `https://admission-form-server-seven.vercel.app/users/${email}`
        );
        setUserInfo(response.data);
        // Set form values for editing
        setValue("fullName", response.data.fullName);
        setValue("collegeName", response.data.collegeName);
      } catch (error) {
        console.error("Error fetching user info:", error);
        toast.error("Failed to fetch user info."); // Notify user of the error
      }
    };

    fetchUserInfo();
  }, [email, setValue]);

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
  };

  const onSubmit = async (data) => {
    try {
      const response = await axios.put(
        `https://admission-form-server-seven.vercel.app/users/${email}`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Update userInfo 
      setUserInfo(response.data); 

      setIsEditing(false);
      toast.success("User info updated successfully!"); 
    } catch (error) {
      console.error("Error updating user info:", error);
      toast.error("Failed to update user info: " + error.message); 
    }
  };

  const handleDelete = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete your account?"
    );
    if (!confirmed) return;

    try {
      await axios.delete(
        `https://admission-form-server-seven.vercel.app/users/${email}`
      );

      toast.success("User account deleted successfully.");
      
    } catch (error) {
      console.error("Error deleting user:", error);
      toast.error("Failed to delete user account: " + error.message); 
    }
  };

  const handleLogout = async () => {
    try {
      await logOut();
      toast.success("You have been logged out successfully.");
    } catch (error) {
      console.error("Error logging out:", error);
      toast.error("Failed to log out: " + error.message); // Error notification
    }
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 text-white">
      {/* Background design */}
      <div className="absolute inset-0 opacity-10">
        <BackgroundDesign />
      </div>

      <div className="relative z-10 flex flex-col md:flex-row items-center py-10">
        {/* User Profile Section */}
        <div className="md:w-[70%] lg:w-[60%] bg-white text-gray-800 shadow-lg rounded-lg p-8 mx-auto md:mx-0 md:ml-10">
          <h1 className="text-3xl font-extrabold text-center text-purple-700 mb-6">
            User Profile
          </h1>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <p className="text-lg">
                <span className="font-bold text-blue-600">User ID:</span>{" "}
                <span className="text-gray-900">{userInfo?.userId}</span>
              </p>
              <div>
                <button
                  onClick={handleLogout}
                  className="bg-[#ff6347] text-white px-4 py-2 rounded mt-2 md:mt-0"
                >
                  Logout
                </button>
              </div>
            </div>
            <p className="text-lg">
              <span className="font-bold text-green-600">Name:</span>{" "}
              {isEditing ? (
                <input
                  type="text"
                  {...register("fullName")}
                  className="text-gray-900 border border-gray-300 rounded p-1 w-full"
                />
              ) : (
                <span className="text-gray-900">{userInfo?.fullName}</span>
              )}
            </p>
            <p className="text-lg">
              <span className="font-bold text-indigo-600">College Name:</span>{" "}
              {isEditing ? (
                <input
                  type="text"
                  {...register("collegeName")}
                  className="text-gray-900 border border-gray-300 rounded p-1 w-full"
                />
              ) : (
                <span className="text-gray-900">{userInfo?.collegeName}</span>
              )}
            </p>
            <p className="text-lg">
              <span className="font-bold text-red-600">Email:</span>{" "}
              <span className="text-gray-900">{email}</span>
            </p>
            <div className="flex flex-col md:flex-row md:space-x-2">
              {isEditing ? (
                <button
                  onClick={handleSubmit(onSubmit)}
                  className="bg-blue-500 text-white px-4 py-2 rounded mt-2 md:mt-0"
                >
                  Save Changes
                </button>
              ) : (
                <button
                  onClick={handleEditToggle}
                  className="bg-yellow-500 text-white px-4 py-2 rounded mt-2 md:mt-0"
                >
                  Edit
                </button>
              )}
              <button
                onClick={handleDelete}
                className="bg-red-600 text-white px-4 py-2 rounded mt-2 md:mt-0"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>

        {/* Decorative Image */}
        <div className="md:w-[30%] mt-8 md:mt-0">
          <img
            className="w-[90%] md:w-full mx-auto rounded-lg"
            src={bgImg}
            alt="Decorative Illustration"
          />
        </div>
      </div>
    </div>
  );
};

export default Profile;
