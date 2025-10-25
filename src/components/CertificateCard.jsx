import React from "react";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function CertificateCard({ cert, onOpen }) {
  return (
    <div className="bg-gray-800 rounded-xl shadow-lg overflow-hidden hover:scale-105 transition transform">
      {/* Certificate Preview */}
      <img
        src={cert.preview}
        alt={cert.title}
        className="w-full h-40 object-cover"
      />

      {/* Certificate Info */}
      <div className="p-4 text-white">
        <h3 className="font-semibold text-lg">{cert.title}</h3>
        <p className="text-sm text-gray-400">{cert.institution}</p>

        {/* View Button */}
        <button
          onClick={() => onOpen(cert)}
          className="mt-3 inline-flex items-center gap-2 px-3 py-2 bg-blue-600 rounded-md hover:bg-blue-700 transition text-sm"
        >
          View Certificate <FaExternalLinkAlt />
        </button>
      </div>
    </div>
  );
}
