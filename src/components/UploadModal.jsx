import React, { useState } from "react";

function UploadModal({ isOpen, onClose }) {
  const [files, setFiles] = useState([]);

  
  const handleFiles = (selectedFiles) => {
    const newFiles = Array.from(selectedFiles).map((file) => ({
      name: file.name,
      status: "Uploading...",
    }));

    setFiles((prev) => [...prev, ...newFiles]);

    
    newFiles.forEach((file, index) => {
      setTimeout(() => {
        setFiles((prev) =>
          prev.map((f) =>
            f.name === file.name
              ? { ...f, status: Math.random() > 0.2 ? "Success" : "Error" } // 80% success
              : f
          )
        );
      }, 2000 + index * 1000);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    handleFiles(e.dataTransfer.files);
  };

  const handleBrowse = (e) => {
    handleFiles(e.target.files);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white w-full max-w-lg p-6 rounded-lg shadow-lg relative">
       
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-gray-800"
        >
          ✖
        </button>

        <h2 className="text-xl font-semibold mb-4">Upload Files</h2>

       
        <div
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
          className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-blue-500"
        >
          <input
            type="file"
            multiple
            className="hidden"
            id="fileInput"
            onChange={handleBrowse}
          />
          <label htmlFor="fileInput" className="cursor-pointer">
            Drag & drop files here <br /> or{" "}
            <span className="text-blue-600 font-medium">browse</span>
          </label>
        </div>

       
        <div className="mt-4 space-y-2 max-h-40 overflow-y-auto">
          {files.map((file, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center border p-2 rounded-md text-sm"
            >
              <span>{file.name}</span>
              <span
                className={`${
                  file.status === "Success"
                    ? "text-green-600"
                    : file.status === "Error"
                    ? "text-red-600"
                    : "text-yellow-600"
                }`}
              >
                {file.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default UploadModal;
