import { Schema,model,models } from "mongoose";
import mongoose from "mongoose";
import { Interface } from "readline";

export const VIDEO_DIMENSION = {
    height : 1920,
    width : 1080
} as const

export interface IVideo {
    _id? : mongoose.Types.ObjectId,
    title: string,
    videoUrl : string,
    thumbnailUrl : string,
    controls?: boolean,
    transformation : {
        height: number,
        width: number,
        quality? : number
    }
    creaatedAt? : Date,
    updatedAt? : Date
}

const videoSchema = new Schema<IVideo>(
    {
        title: {type:String, required:true},
        videoUrl: {type:String, required:true},
        thumbnailUrl: {type:String, required:true},
        controls: {type:Boolean, default:true},
        transformation: {
            height : {type: Number , default: VIDEO_DIMENSION},
            width : {type: Number , default: VIDEO_DIMENSION}
        }
    },
    {timestamps: true}
)

const videoModel = models?.Video ||model("video", videoSchema)

export default videoModel;