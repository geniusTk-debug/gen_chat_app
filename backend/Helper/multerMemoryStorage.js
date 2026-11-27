import multer from "multer";

const uploadImgMemoryStorage = multer({
  storage: multer.memoryStorage(),
  fileFilter(req, file, cb) {
    const allowed = ["image/jpeg", "image/png", "image/webp", "image/gif"];

    if (allowed.includes(file.mimetype)) {
      return cb(null, true);
    }
    cb(new Error("invalid file type"));
  }
});

export default uploadImgMemoryStorage;