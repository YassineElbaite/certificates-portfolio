import React from "react";

export default function CertificateModal({ cert, onClose }) {
  if (!cert) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/60" onClick={onClose}></div>

      {/* Modal box */}
      <div className="relative bg-gray-900 rounded-xl shadow-2xl max-w-4xl w-full p-4 z-10">
        <h2 className="text-xl font-bold text-white mb-2">{cert.title}</h2>
        <p className="text-gray-400 mb-4">{cert.institution}</p>

        {/* Certificate display */}
        <iframe
          src={cert.file}
          title={cert.title}
          className="w-full h-[70vh] border-0 rounded"
        ></iframe>

        {/* Action buttons */}
        <div className="flex justify-end gap-2 mt-4">
          <a
            href={cert.file}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
          >
            Open full
          </a>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-gray-700 text-white rounded hover:bg-gray-600 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
