import express from 'express';
import controller from '../Controller/controller.js';
import authMiddleware from '../Middleware/authMiddleware.js';
import uploadImgDiskStorage from '../Helper/uploadImgDiskStorage.js';
// import uploadImgMemoryStorage from '../Helper/multerMemoryStorage.js';
const router = express.Router();


//get all
router.get('/api/chat-history', controller.chatHistory);

//get by id
router.get('/api/chat/:id', controller.single)

//update title
router.patch('/api/user/chat/:id', controller.updateTitle)

//delete chat docs
router.delete('/api/user/chat/:id', controller.remove)
//store on **
router.post('/api/chat', uploadImgDiskStorage.array('images', 5), controller.integrate);









export default router;

//register
// router.post('/api/user/register', controller.register ) 

// //login
// router.post('/api/user/login', controller.login);
// //get single(id)
// router.get('/api/chat/id',controller.sendToClientSingle);
// //update single(id)
// router.patch('/api/chat/id',controller.update)
// //delete single(id)
// router.delete('/api/chat/id', controller.remove)
