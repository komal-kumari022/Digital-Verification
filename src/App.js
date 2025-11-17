// src/App.jsx
import React, { useState } from "react";
import GrantPermissionPage from "./components/GrantPermissionPage";
import VerificationFormPage from "./components/VerificationFormPage";
import "./index.css"; 
const App = () => {
  const [currentPage, setCurrentPage] = useState("permission");

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6 font-sans">
      {currentPage === "permission" ? (
        <GrantPermissionPage onGrant={() => setCurrentPage("form")} />
      ) : (
        <VerificationFormPage onBack={() => setCurrentPage("permission")} />
      )}
    </div>
  );
};

export default App;
