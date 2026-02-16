import exp from 'express'
import { userRoute } from './UserAPI.js'
import { UserTypeModel } from '../models/UserModel.js'
export const  adminRoute=exp.Router()

// //Read all articles
// userRoute.get('/articles',async(req,res)=>{
//     let articel = await UserTypeModel.find()
//     res.status(200).json({message:"all articels",payload:articels})
// })
//Block
//Block
userRoute.put('/block-user/:userid', async (req, res) => {

    let userId = req.params.userid;

    let user = await UserTypeModel.findById(userId);

    if (!user) {
        return res.status(404).json({ message: "user not found" });
    }

    let updated = await UserTypeModel.findByIdAndUpdate(
        userId,
        { $set: { isActive: false } },
        { new: true }
    );

    res.status(200).json({ message: "user is blocked sucessfully", payload: updated });

})

userRoute.put('/unblock-user/:userid', async (req, res) => {

    let userId = req.params.userid;

    let user = await UserTypeModel.findById(userId);

    if (!user) {
        return res.status(404).json({ message: "user not found" });
    }

    let updated = await UserTypeModel.findByIdAndUpdate(
        userId,
        { $set: { isActive: true } },
        { new: true }
    );

    res.status(200).json({ message: "user is unbloced suceesfully", payload: updated })

})
