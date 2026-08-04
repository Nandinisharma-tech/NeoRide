import multer from "multer";
import { CloudinaryStorage } from "multer-storage-cloudinary";
import cloudinary from "./cloudinary.js";

const storage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "neoride/partner-documents", // organizes uploads inside your Cloudinary account
    allowed_formats: ["jpg", "jpeg", "png", "pdf"],
    resource_type: "auto", // lets Cloudinary handle both images and PDFs correctly
  },
});

const upload = multer({ storage });

export default upload;