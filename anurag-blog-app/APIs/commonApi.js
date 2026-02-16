import exp from'express'
import { authenticate } from '../services/authService.js';
import { UserTypeModel } from '../models/UserModel.js';
import bcrypt from 'bcryptjs/dist/bcrypt.js';

export const commonRouter =exp.Router()

//login
commonRouter.post("/login",async(req,res) =>{
    //get user cred object
      let userCred = req.body;
      //call authenticate service
      let { token, user } = await authenticate(userCred);
      //save tokan as httpOnly cookie
      res.cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
      });
      //send res
      res.status(200).json({ message: "login success", payload: user });
})

//logout

commonRouter.get("/logout",async(req,res)=>{

 
    //Clear the cookie named 'token
    res.clearCookie('token', {
        httpOnly : true,
        secure : false,
        sameSite : 'lax'
    })
    res.status(200).json({message : "logged out successfully"});
})


//common password
commonRouter.put('/change-password',async(req,res)=>{
    //get current password and new password
    //check the current password is correct or not
    //replace curretnn password is with new password
    //send res
     
    try {

        //get current password and new password
        let { email, currentPassword, newPassword } = req.body;

        //find user
        let user = await UserTypeModel.findOne({ email });

        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }

        //check the current password is correct or not
        let isMatch = await bcrypt.compare(currentPassword, user.password);

        if (!isMatch) {
            return res.status(401).json({ message: "current password is incorrect" });
        }

        //replace curretnn password is with new password
        let hashedPassword = await bcrypt.hash(newPassword, 10);

        user.password = hashedPassword;

        await user.save();

        //send res
        res.status(200).json({ message: "password changed successfully" });

    }
    catch (err) {
        res.status(500).json({ message: "error", reason: err.message });
    }
})
 


 