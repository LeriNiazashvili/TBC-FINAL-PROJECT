import { useState } from "react";

// ლოგოზე დაკლიკებისას მომხმარებელი გადადის თიბისის განათლების ვებგვერდზე.
// ლოგოს ფაილი ჩადე: frontend/public/tbc-logo.png (თუ ფაილი არ არის, ტექსტური ვერსია გამოჩნდება)
export default function TbcLogo({ className = "h-9", light = false }) {
  const [failed, setFailed] = useState(false);

  return (
    <a
      href="https://www.tbceducation.ge/"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="თიბისის განათლება (გაიხსნება ახალ ფანჯარაში)"
      className="inline-flex items-center"
    >
      {failed ? (
        <span className={`text-lg font-bold ${light ? "text-white" : "text-brand-900"}`}>TBC Education</span>
      ) : (
        <img src="/tbc-logo.png" alt="TBC Education" className={`${className} w-auto`} onError={() => setFailed(true)} />
      )}
    </a>
  );
}
