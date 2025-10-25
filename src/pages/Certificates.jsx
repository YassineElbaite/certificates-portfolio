import React, { useState } from "react";
import certificates from "../data/certificatesData";
import CertificateCard from "../components/CertificateCard";
import CertificateModal from "../components/CertificateModal"; // we will create it next

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  const openModal = (cert) => {
    setSelectedCert(cert);
  };

  const closeModal = () => {
    setSelectedCert(null);
  };

  return (
    <main className="min-h-screen bg-gray-900 p-8 text-white">
      <div className="max-w-6xl mx-auto">
        {/* Page Title */}
        <header className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold">My Certificates</h1>
          <p className="text-gray-400 mt-2 max-w-2xl mx-auto">
            Certifications and achievements I earned in Data Science, AI, and
            Web Development.
          </p>
        </header>

        {/* Certificates Grid */}
        <section className="grid gap-6 sm:grid-cols-2 md:grid-cols-3">
          {certificates.map((cert) => (
            <CertificateCard key={cert.id} cert={cert} onOpen={openModal} />
          ))}
        </section>

        {/* Modal */}
        {selectedCert && (
          <CertificateModal cert={selectedCert} onClose={closeModal} />
        )}
      </div>
    </main>
  );
}
