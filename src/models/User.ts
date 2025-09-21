import mongoose, { model, models, Schema } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser{
    email: String,
    password : String,
    _id? :mongoose.Types.ObjectId;
    createdAt? : Date;
    updatedAt?:Date 
}

const userSchema = new Schema<IUser>(
    {
        email: {type:String, required: true, unique:true},
        password: {type:String, required: true},
    },
    {timestamps: true}

);

userSchema.pre("save", async function (next) {
    if(this.isModified("password")){
        const hasedPassword = await bcrypt.hash("password",10)
        this.password = hasedPassword
    }
    next();
})
const  UserModel = models?.User || model<IUser>("User", userSchema)

export default UserModel