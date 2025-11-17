// src/components/FileUploadField.jsx
import React from "react";
import { Camera } from "lucide-react";

const FileUploadField = ({ label, id, children }) => (
  <div className="flex flex-col space-y-2">
    <label
      htmlFor={id}
      className="text-sm font-medium text-gray-700 flex items-center"
    >
      {children}
      <span className="ml-2">{label}</span>
      <span className="text-red-500 ml-1">*</span>
    </label>

    <label
      htmlFor={id}
      className="cursor-pointer p-6 rounded-xl text-center neu-card hover:brightness-105 transition"
    >
      <input
        type="file"
        id={id}
        name={id}
        accept="image/*"
        required
        className="hidden"
      />

      <Camera className="w-8 h-8 text-blue-600 mb-2" />
      <p className="text-sm font-semibold text-gray-800">
        Click to Upload File
      </p>
      <p className="text-xs text-gray-500">PNG / JPG (Max 5MB)</p>
    </label>
  </div>
);

export default FileUploadField;
