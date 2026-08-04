import express from "express";
import upload from "../config/multer.js";
import {
  updateProfile,
  uploadDocuments,
  updateBankDetails,
} from "../controllers/partner.controller.js";

const router = express.Router();

router.put("/profile", updateProfile);

router.post(
  "/documents",
  upload.fields([
    { name: "license", maxCount: 1 },
    { name: "registration", maxCount: 1 },
  ]),
  uploadDocuments
);

router.put("/bank-details", updateBankDetails);

export default router;