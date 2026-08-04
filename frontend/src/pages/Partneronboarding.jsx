import { useState } from "react";
import api from "../api/axios";

export default function PartnerOnboarding() {
  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [vehicleType, setVehicleType] = useState("sedan");

  const [licenseNumber, setLicenseNumber] = useState("");
  const [licenseFile, setLicenseFile] = useState(null);
  const [registrationFile, setRegistrationFile] = useState(null);

  const [bankAccountNumber, setBankAccountNumber] = useState("");
  const [bankIFSC, setBankIFSC] = useState("");

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await api.put("/api/partner/profile", { userId, vehicleType });
      setMessage(res.data.message);
      setStep(2);
    } catch (err) {
      console.error("Profile submit error:", err);
      setMessage(err.response?.data?.message || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleDocumentsSubmit = async (e) => {
    e.preventDefault();
    if (!licenseFile || !registrationFile) {
      setMessage("Please select both files");
      return;
    }
    setLoading(true);
    setMessage("");

    const formData = new FormData();
    formData.append("userId", userId);
    formData.append("licenseNumber", licenseNumber);
    formData.append("license", licenseFile);
    formData.append("registration", registrationFile);

    try {
      const res = await api.post("/api/partner/documents", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setMessage(res.data.message);
      setStep(3);
    } catch (err) {
      console.error("Documents submit error:", err);
      setMessage(err.response?.data?.message || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleBankSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const res = await api.put("/api/partner/bank-details", {
        userId,
        bankAccountNumber,
        bankIFSC,
      });
      setMessage(res.data.message);
      setStep(4);
    } catch (err) {
      console.error("Bank submit error:", err);
      setMessage(err.response?.data?.message || err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>🚗 Driver Onboarding</h1>
      <p>Step {Math.min(step, 3)} of 3</p>
      {message && <p style={{ color: "#4ade80" }}>{message}</p>}

      {step === 1 && (
        <form onSubmit={handleProfileSubmit}>
          <label>
            Your User ID (temporary — until login is wired up):
            <input type="text" value={userId} onChange={(e) => setUserId(e.target.value)} required
              style={{ display: "block", width: "100%", marginBottom: "10px" }} />
          </label>
          <label>
            Vehicle Type:
            <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}
              style={{ display: "block", width: "100%", marginBottom: "10px" }}>
              <option value="sedan">Sedan</option>
              <option value="bike">Bike</option>
              <option value="auto">Auto</option>
            </select>
          </label>
          <button type="submit" disabled={loading}>{loading ? "Saving..." : "Next"}</button>
        </form>
      )}

      {step === 2 && (
        <form onSubmit={handleDocumentsSubmit}>
          <label>
            License Number:
            <input type="text" value={licenseNumber} onChange={(e) => setLicenseNumber(e.target.value)} required
              style={{ display: "block", width: "100%", marginBottom: "10px" }} />
          </label>
          <label>
            License Image:
            <input type="file" accept="image/*" onChange={(e) => setLicenseFile(e.target.files[0])} required
              style={{ display: "block", marginBottom: "10px" }} />
          </label>
          <label>
            Vehicle Registration:
            <input type="file" accept="image/*" onChange={(e) => setRegistrationFile(e.target.files[0])} required
              style={{ display: "block", marginBottom: "10px" }} />
          </label>
          <button type="submit" disabled={loading}>{loading ? "Uploading..." : "Next"}</button>
        </form>
      )}

      {step === 3 && (
        <form onSubmit={handleBankSubmit}>
          <label>
            Bank Account Number:
            <input type="text" value={bankAccountNumber} onChange={(e) => setBankAccountNumber(e.target.value)} required
              style={{ display: "block", width: "100%", marginBottom: "10px" }} />
          </label>
          <label>
            IFSC Code:
            <input type="text" value={bankIFSC} onChange={(e) => setBankIFSC(e.target.value)} required
              style={{ display: "block", width: "100%", marginBottom: "10px" }} />
          </label>
          <button type="submit" disabled={loading}>{loading ? "Submitting..." : "Finish"}</button>
        </form>
      )}

      {step === 4 && (
        <div>
          <h2>🎉 Onboarding complete!</h2>
          <p>Your application is pending admin approval (Phase 7 will handle this).</p>
        </div>
      )}
    </main>
  );
}