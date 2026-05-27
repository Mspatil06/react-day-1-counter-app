import React, { useState, useEffect } from "react";
// --- Roles defined in your recording ---
const ROLES = ["Employee", "HR", "Admin", "Manager"];
const Task = () => {
 // State to track which screen to show: 'landing', 'login', or 'profile'
 const [view, setView] = useState("landing");
 // State to track the selected role
 const [selectedRole, setSelectedRole] = useState(null);
 // Check for existing token on refresh
 useEffect(() => {
   const token = localStorage.getItem("token");
   const savedRole = localStorage.getItem("userRole");
   if (token && savedRole) {
     setSelectedRole(savedRole);
     setView("profile");
   }
 }, []);
 // --- Auth Actions ---
 const handleRoleSelect = (role) => {
   setSelectedRole(role);
   setView("login");
 };
 const handleLogin = () => {
   localStorage.setItem("token", `dummy-token-${selectedRole}`);
   localStorage.setItem("userRole", selectedRole);
   setView("profile");
 };
 const handleLogout = () => {
   localStorage.removeItem("token");
   localStorage.removeItem("userRole");
   setSelectedRole(null);
   setView("landing");
 };
 // --- UI Sections ---
 // 1. Landing Page
 if (view === "landing") {
   return (
<div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
<h1 className="text-3xl font-bold mb-8">Select Your Role</h1>
<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
         {ROLES.map((role) => (
<button
             key={role}
             onClick={() => handleRoleSelect(role)}
             className="px-8 py-4 bg-indigo-600 text-white rounded-lg shadow hover:bg-indigo-700 transition"
>
             {role}
</button>
         ))}
</div>
</div>
   );
 }
 // 2. Login Page
 if (view === "login") {
   return (
<div className="flex items-center justify-center min-h-screen bg-gray-50">
<div className="p-8 bg-white shadow-lg rounded-xl w-80 text-center">
<h2 className="text-2xl font-bold mb-6 text-gray-800">{selectedRole} Login</h2>
<button
           onClick={handleLogin}
           className="w-full py-3 bg-green-500 text-white font-semibold rounded-md hover:bg-green-600 transition"
>
           Login as {selectedRole}
</button>
<button
           onClick={() => setView("landing")}
           className="mt-4 text-sm text-gray-500 underline"
>
           Back to Role Selection
</button>
</div>
</div>
   );
 }
 // 3. Profile Page
 if (view === "profile") {
   return (
<div className="flex flex-col items-center justify-center min-h-screen bg-white">
<div className="p-10 border border-gray-200 rounded-2xl text-center shadow-sm">
<h1 className="text-4xl font-extrabold text-indigo-900 mb-4">Welcome</h1>
<p className="text-xl text-gray-500 mb-8">
           Profile: <span className="font-bold text-gray-800">{selectedRole}</span>
</p>
<button
           onClick={handleLogout}
           className="px-6 py-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition"
>
           Logout
</button>
</div>
</div>
   );
 }
 return null;
};
export default Task;