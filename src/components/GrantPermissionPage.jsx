// src/components/GrantPermissionPage.jsx
import React from "react";
import { Camera, MapPin } from "lucide-react";

const GrantPermissionPage = ({ onGrant }) => (
  <div className="p-10 neu-card max-w-lg w-full text-center">

    <div className="flex justify-center space-x-6 mb-6">
      <MapPin className="w-14 h-14 text-blue-600" />
      <Camera className="w-14 h-14 text-blue-600" />
    </div>

    <h1 className="text-3xl font-extrabold text-gray-800 mb-4">
      Verification Pre-Check
    </h1>

    <p className="text-gray-600 mb-6 leading-relaxed">
      To continue, please allow access to:
      <br />
      <span className="font-bold text-blue-700">Location</span> &{" "}
      <span className="font-bold text-blue-700">Camera</span>
    </p>

    <button
      onClick={onGrant}
      className="neu-button w-full py-3 font-semibold text-white bg-primary-gradient hover:brightness-110"
    >
      Grant Permission
    </button>

    <p className="mt-4 text-xs text-gray-500">
      Permissions will be requested automatically.
    </p>
  </div>
);

export default GrantPermissionPage;
