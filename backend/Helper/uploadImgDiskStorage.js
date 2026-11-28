import multer from 'multer';
import path from 'path';
import { fileURLToPath } from 'url';


const _filename = fileURLToPath(import.meta.url);
const _dirname = path.dirname(_filename);

const storage = multer.diskStorage( {
    destination: function(req, file, cb) {
        cb(null, path.join(_dirname, '../db/diskStorage' ))
    },
    filename : function (req, file, cb) {
        const extension = path.extname(file.originalname);
        const filename = path.basename(file.originalname, extension);
        const uniqueId = crypto.randomUUID() + '-';

        cb(null, `${uniqueId}${filename}${extension}`);
    }
    
})

const uploadImgDiskStorage = 
    multer({storage, 
    fileFilter (req, file, cb) {
       const allowed = ["image/jpeg","image/png","image/webp","image/gif"];

       if(allowed.includes(file.mimetype)) {
         return cb(null, true);
       }
       cb(new Error('invalid file type'))
    }
});


export default uploadImgDiskStorage;