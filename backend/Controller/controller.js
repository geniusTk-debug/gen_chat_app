import { askAI } from "../Service/service.js";
import Chat from "../Model/schema.js";
import User from "../Model/authSchema.js";
import createToken from "../Helper/jwt.js";
import { timeLimit } from "../Helper/jwt.js";
import StoreKeeper from "../Service/storeKeeper.js";
import { set, Types } from "mongoose";
import {readFile} from "fs/promises";

import { url } from "inspector";
import { type } from "os";
import path from 'path';
import { unlink } from "node:fs/promises";

const controller = {

    chatHistory : async (req,res) => {
        
        try {
            const chat = await Chat.find()
        return res.status(200).json(chat);
        } catch (error) {
            console.log(error)
            return res.status(400).json({ msg : 'Chat History Unavailiable' })
        }

    
    },

    single : async (req, res) => {
        try {
            const id = req.params.id;
        const chById = await Chat.findById(id)
        return res.status(200).json(chById)
        } catch (error) {
            console.log(error)
            res.status(400).json(error?.message)
        }
    },

    updateTitle : async (req, res) => {
        try {

            const updateT = await Chat.findByIdAndUpdate(req.params.id, {
                title : req.body.title,
            }, { returnDocument : 'after' })

            if(updateT) {
                return res.status(200).json(updateT)
            }
        } catch (error) {
            console.log(error)
            return res.status(400).json(error)
        }
    },

    remove : async (req, res) => {
        try {
    const _id = req.params.id;
    const existed = await Chat.findById(_id);
        if(!existed) return res.status(404).json('Chat doesn"t found');

    const targetFiles = [...new Set(
        existed.messages.flatMap((message)=> 
                            (message.images ?? [])).map((img)=>
                            img.filename).filter(Boolean)
    )]

        console.log(targetFiles, 'targetFile inside remove')
    const operationPath = path.resolve(process.cwd(),'db/diskStorage')
    
    const deletedChat = await Chat.findByIdAndDelete(_id);
    if(!deletedChat) return res.status(500).json('Something went wrong. Delete chat failed')
    
    const result = await Promise.allSettled(
                   targetFiles.map((img) => {
                    return unlink(path.join(
                        operationPath, path.basename(img)
                    ))
                   })
    )

    const failed = result.filter(img => img.status === 'rejected')

    const success = result.filter(img => img.status === 'fulfilled')

    return res.status(200).json({
        msg : 'Files deleted',
        failed : failed.length+'failed',
        success : success.length+'success'
    })
        
        } catch (error) {
            console.log(error)
            return res.status(504).json({
                msg : 'unknown error occurred',
                error : error.message
            })
        }
    },


integrate :async (req,res)=> {
        
    if (!req.body) return res.status(400).json('missing data');
    try {

        const incoming = req.body; //see more at frontend/useFetch
        const media = req.files; //img
        if(process.env.PD !== 'production') {
            console.log('Controller', {
                "originalname" : media?.originalname,
                "filename" : media?.filename,
                "mimetype" : media?.mimetype,
                "path" : media?.path,
                "buffer" : media?.buffer ? '<Buffer existed>' 
                         : '<No Buffer>',
                "model" : incoming.model         
            })
        };

        // if(media) {
        //     const imageData =  await readFile(media.path);
        //     const imageBuffer = imageData.toString('base64');
        //     messageContent.push({
        //         "type" : "image_url",
        //         "image_url" : {
        //             "url" : `data:${media.mimetype};base64,${imageBuffer}`
        //         }
        //     })
        // }

        const messageContent = [
            {
                "type" : "text",
                "text" : incoming.value
            }
        ];

        if(media) {
            const mediaArray = await Promise.all(
                media.map(async (image) => {
                    const imageBuffer = await readFile(image.path);

                    const image64 = imageBuffer.toString('base64');
                    return {
                        "type" : "image_url",
                        "image_url" : {
                            "url" : `data:${image.mimetype};base64,${image64}`
                        }
                    }
                })
            )
            
            messageContent.push(...mediaArray)
        };
        

        const question = {
            "model" : incoming.model.startsWith('gpt') ?
                       `openai/${incoming.model}` 
                       : incoming.model.startsWith('qwen') 
                        ? `qwen/${incoming.model}`
                        : incoming.model
            ,
            "messages" : [
                {
                    "role" : "user",
                    "content" : media ? messageContent
                                      : incoming.value
                },
            ],
            stream: true
        }

        const userId = req.user?.[0]?._id;
        const testId = !incoming.chatId || incoming.chatId === "null";

        const chatId = testId
                           ? new Types.ObjectId().toString()
                           : incoming.chatId;

        const currentModel = question.model;
        const data = await askAI(
            {
                res, 
                question, 
            }
        );
        res.setHeader('G-Chat-Id', chatId)
        const reader = data.body.getReader();
            const decoder = new TextDecoder();
            let buffer = '';
            let fullResponse = '';

        while (true) {
            const stream = await reader.read();
            if (stream.done) break;
            
            buffer += decoder.decode(stream.value, {
              stream: true,
            });

            const events = buffer.split('\n\n');
            buffer = events.pop();

            for (const event of events) {
                const line = event.trim()

                if (!line.startsWith('data:')) {
                    continue;
                }

                const data = line.replace(/^data:\s*/, "");

                if (data === '[DONE]') break;
                
                const json = JSON.parse(data);
                const streamText = json.choices?.[0]?.delta?.content;
                if (streamText) {
                    fullResponse += streamText;
                    res.write(streamText);
                }
    }
} //while loop end here..
if(!res.headersSent) return res.status(500).json(error?.message || "Something went wrong");
//mongo db
const db = await StoreKeeper({
    fullResponse,
    title : incoming.title,
    client_text : incoming.value,
    userId,
    chatId : new Types.ObjectId(chatId),
    model : currentModel,
    images : media ? media.map((f)=>(
       {
        filename : f.filename,
        mimetype : f.mimetype,
        url : `/upload/${f.filename}`
       } 
    ))  
    : undefined 
});

if(!db) return res.status(500).json('Failed to store chat history');
    
    console.log(db, 'return uploadImage...&&&&&&&&&&')
    return res.status(200).end(); // stream end here
    



} catch (error) {
        console.log(error, 'inside catch')
        console.log(error?.message, 'inside catch main controller')
        return res.status(400).json('unknown error occoured ',error)
    }
}, //integrate function end here

    
    register : async (req, res) => {
        
        try {
            const { email, username, password } = req.body;
            const user = await User.register(username, email, password );
            const token = await createToken(user._id);
            res.cookie('jwt', token, { httpOnly : true, maxAge : timeLimit * 1000 } )
    return res.status(200).json({ user, token });
} catch (error) {
    return res.status(400).json(error.message)
}
    },



    login : async (req, res) =>{
        try {
            const { email, password } = req.body;
            
            const user = await User.login( email, password );
            const token = createToken(user._id);
            res.cookie('jwt', token, { httpOnly : true, maxAge : timeLimit * 1000 })
            
            return res.status(200).json(user);
            
        } catch (error) {
            
            console.log(error.message)
            return res.status(400).json(error.message);
        }
    },

    logout : async (req, res) => {
        try {
            res.clearCookie('jwt')
        return res.status(200).json('logout successfully')
        } catch (error) {
            console.log(error)
            return res.status(400).json(error.message)
        }
    },
    
    me : async (req, res) => {
        try {
            const user = {
            user : {
                username : req.user[0].username,
            email : req.user[0].email
            }
        }
        return res.status(200).json(user);
        } catch (error) {
            return res.status(400).json(error)
        }
    },
}


export default controller;
