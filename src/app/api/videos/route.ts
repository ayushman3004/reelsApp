import { authOptions } from "@/lib/auth";
import { dbConnect } from "@/lib/dbconfig";
import videoModel from "@/models/Video";
import { getServerSession } from "next-auth";
import { transform } from "next/dist/build/swc/generated-native";
import { NextRequest, NextResponse } from "next/server";
import { json } from "stream/consumers";

export async function GET() {
    try {
        await dbConnect();
        const videos = await videoModel.find({}).sort({createdAt : -1}).lean()
        if(!videos || videos.length === 0){
            return NextResponse.json([],{status:200})
        }
        return NextResponse.json(videos);

    } catch (error) {
        return NextResponse.json(
            {error: error},
            {status:500}
        )
    }
}
export async function POST(request:NextRequest) {
    try {
        const session = await getServerSession(authOptions)
        if(!session){
            return NextResponse.json(
                {message: "Unauthorized"},
                {status:401}
            )
        }

        await dbConnect();
        const body = await request.json()

        if(!body.title || !body.thumbnailUrl || !body.description || !body.videoUrl){
            return NextResponse.json(
                {message: "Missing required fields "},
                {status:400}
            )
        }

        const videoData = {
            ...body,
             controls: body.controls ?? true,
             transformation : {
                height : 1920,
                width : 1080,
                quality  : body.transformation?.quality ?? 100 
            }
        }

        const newVideo = await videoModel.create(videoData) 

        return NextResponse.json(newVideo)
    } catch (error) {
        return NextResponse.json(
            {error: error},
            {status:500}
        )
    }
}