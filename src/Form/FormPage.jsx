import React from "react";
import { useState } from "react";

export const FormPage = () => {
  const [formData, setFormData] = useState({
    session_id: "",
    network_packet_size: "",
    protocol_type: "",
    login_attempts: "",
    session_duration: "",
    encryption_used: "",
    ip_reputation_score: "",
    failed_logins: "",
    browser_type: "chrome",
    unusual_time_access: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form Data:", formData);

    // try {
    //   const response = await fetch("http://127.0.0.1:8000/predict", {
    //     method: "POST",
    //     headers: { "Content-Type": "application/json" },
    //     body: JSON.stringify(formData),
    //   });

    //   const result = await response.json();
    //   alert(`Prediction Result: ${result.prediction}`);
    // } catch (error) {
    //   console.error("Error:", error);
    //   alert("Something went wrong while sending data!");
    // }
  };
  return (
    // Center viewport with gradient background
    <div className="form-viewport d-flex align-items-center justify-content-center">
      {/* Card panel */}
      <div className="form-card card shadow-sm">
        <div className="card-body">
          <h3 className="form-heading text-center mb-4">Website Attack Detector Form</h3>

          {/* Responsive form width handled via CSS (no inline maxWidth) */}
          <form className="mx-auto form-content" onSubmit={handleSubmit}>
            {/* Session ID */}
            <div className="mb-3">
              <label className="form-label">Session ID</label>
              <input
                type="text"
                className="form-control"
                name="session_id"
                value={formData.session_id}
                onChange={handleChange}
                required
              />
            </div>

            {/* Network Packet Size */}
            <div className="mb-3">
              <label className="form-label">Network Packet Size</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                name="network_packet_size"
                value={formData.network_packet_size}
                onChange={handleChange}
                required
              />
            </div>

            {/* Protocol Type */}
            <div className="mb-3">
              <label className="form-label">Protocol Type</label>
              <input
                type="text"
                className="form-control"
                name="protocol_type"
                value={formData.protocol_type}
                onChange={handleChange}
                required
              />
            </div>

            {/* Login Attempts */}
            <div className="mb-3">
              <label className="form-label">Login Attempts</label>
              <input
                type="number"
                className="form-control"
                name="login_attempts"
                value={formData.login_attempts}
                onChange={handleChange}
                required
              />
            </div>

            {/* Session Duration */}
            <div className="mb-3">
              <label className="form-label">Session Duration</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                name="session_duration"
                value={formData.session_duration}
                onChange={handleChange}
                required
              />
            </div>

            {/* Encryption Used */}
            <div className="mb-3">
              <label className="form-label">Encryption Used</label>
              <input
                type="text"
                className="form-control"
                name="encryption_used"
                value={formData.encryption_used}
                onChange={handleChange}
                required
              />
            </div>

            {/* IP Reputation Score */}
            <div className="mb-3">
              <label className="form-label">IP Reputation Score</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                name="ip_reputation_score"
                value={formData.ip_reputation_score}
                onChange={handleChange}
                required
              />
            </div>

            {/* Failed Logins */}
            <div className="mb-3">
              <label className="form-label">Failed Logins</label>
              <input
                type="number"
                className="form-control"
                name="failed_logins"
                value={formData.failed_logins}
                onChange={handleChange}
                required
              />
            </div>

            {/* Browser Type */}
            <div className="mb-3">
              <label className="form-label">Browser Type</label>
              <select
                className="form-select"
                name="browser_type"
                value={formData.browser_type}
                onChange={handleChange}
              >
                <option value="chrome">Chrome</option>
                <option value="firefox">Firefox</option>
                <option value="ie">Internet Explorer</option>
                <option value="opera">Opera</option>
              </select>
            </div>

            {/* Unusual Time Access */}
            <div className="mb-3">
              <label className="form-label">Unusual Time Access</label>
              <input
                type="number"
                step="0.01"
                className="form-control"
                name="unusual_time_access"
                value={formData.unusual_time_access}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="mb-3 btn btn-primary w-100">
              Predict Risk
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
