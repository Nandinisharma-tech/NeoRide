import User from "../models/User.js";

// PUT /api/partner/profile  (Step 1: basic profile info)
export const updateProfile = async (req, res) => {
  try {
    const { userId, vehicleType } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { vehicleType, role: "driver", onboardingStep: 1 },
      { new: true } // return the UPDATED document, not the old one
    );

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "Profile step completed", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// POST /api/partner/documents  (Step 2: license + vehicle registration uploads)
export const uploadDocuments = async (req, res) => {
  try {
    const { userId, licenseNumber } = req.body;

    // req.files comes from multer — it holds the uploaded file info, INCLUDING the Cloudinary URL
    const licenseFile = req.files?.license?.[0];
    const registrationFile = req.files?.registration?.[0];

    if (!licenseFile || !registrationFile) {
      return res.status(400).json({ message: "Both license and registration files are required" });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      {
        licenseNumber,
        licenseImageUrl: licenseFile.path, // multer-storage-cloudinary puts the hosted URL here
        vehicleRegistrationUrl: registrationFile.path,
        onboardingStep: 2,
      },
      { new: true }
    );

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "Documents uploaded successfully", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// PUT /api/partner/bank-details  (Step 3: bank details)
export const updateBankDetails = async (req, res) => {
  try {
    const { userId, bankAccountNumber, bankIFSC } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { bankAccountNumber, bankIFSC, onboardingStep: 3 },
      { new: true }
    );

    if (!user) return res.status(404).json({ message: "User not found" });

    res.json({ message: "Bank details saved. Onboarding complete — pending admin approval.", user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};