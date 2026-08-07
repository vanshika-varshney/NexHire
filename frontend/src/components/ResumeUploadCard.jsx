import { useState, useRef } from "react";
import { Upload, FileText, X, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "../context/ToastContext";
import api from "../services/axios";

const buildJobDescription = (targetRole) => {
  const trimmed = String(targetRole || "").trim();
  return trimmed ? `Target role: ${trimmed}` : "";
};

export default function ResumeUploadCard({ onUpload }) {
  const storedUser = JSON.parse(localStorage.getItem("nexhire_user") || "{}");
  const profileSkills = Array.isArray(storedUser.skills) ? storedUser.skills : [];

  const [file, setFile] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [targetRole, setTargetRole] = useState("");
  const inputRef = useRef(null);
  const { addToast } = useToast();

  const handleFile = async (f) => {
    if (!f) return;

    const allowed = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    if (!allowed.includes(f.type)) {
      addToast("Please upload a PDF or DOCX file", "error");
      return;
    }

    if (f.size > 5 * 1024 * 1024) {
      addToast("File size must be under 5MB", "error");
      return;
    }

    if (!targetRole.trim()) {
      addToast("Please enter a target role before uploading a resume", "error");
      return;
    }

    setFile(f);

    const formData = new FormData();
    formData.append("resume", f);
    formData.append("targetRole", targetRole.trim());
    formData.append("profileSkills", JSON.stringify(profileSkills));

    try {
      const res = await api.post("/resume/analyze", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      onUpload(res.data.analysis);

      addToast("Resume analyzed successfully!", "success");
    } catch (err) {
      console.log("FULL ERROR:", err);
      console.log("STATUS:", err.response?.status);
      console.log("DATA:", err.response?.data);
      console.log("MESSAGE:", err.message);

      addToast("Resume analysis failed", "error");
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className="card">
      <h3 className="font-semibold text-white mb-1">Upload Resume</h3>
      <p className="text-sm text-gray-400 mb-4">PDF or DOCX, max 5MB</p>

      <label className="block text-sm text-gray-300 mb-2" htmlFor="target-role">
        Target role or job title
      </label>
      <input
        id="target-role"
        type="text"
        value={targetRole}
        onChange={(e) => setTargetRole(e.target.value)}
        placeholder="e.g. Frontend Developer, Data Analyst, Product Manager"
        className="w-full rounded-lg border border-white/10 bg-navy/60 px-3 py-2 text-sm text-white outline-none focus:border-cyan"
      />
      <p className="text-xs text-gray-500 mt-1">Enter the role you want your resume to be evaluated against.</p>

      {!file ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
          className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-all duration-200 ${
            dragging
              ? "border-purple bg-purple/10"
              : "border-white/10 hover:border-purple/40 hover:bg-purple/5"
          }`}
        >
          <motion.div animate={dragging ? { scale: 1.05 } : { scale: 1 }}>
            <Upload className="w-10 h-10 text-purple mx-auto mb-3" />
            <p className="text-white font-medium">Drop your resume here</p>
            <p className="text-sm text-gray-500 mt-1">or click to browse</p>
          </motion.div>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.doc,.docx"
            className="hidden"
            onChange={(e) => handleFile(e.target.files[0])}
          />
        </div>
      ) : (
        <div className="flex items-center gap-3 p-4 rounded-xl bg-lime/5 border border-lime/20">
          <FileText className="w-8 h-8 text-lime shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-white font-medium truncate">{file.name}</p>
            <p className="text-xs text-gray-400">
              {(file.size / 1024).toFixed(1)} KB
            </p>
          </div>
          <CheckCircle className="w-5 h-5 text-lime shrink-0" />
          <button
            onClick={() => setFile(null)}
            className="p-1 text-gray-400 hover:text-red-400 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
