import { NextResponse, NextRequest } from "next/server";
import UserModel from "@/models/User";
import { dbConnect } from "@/lib/dbconfig";
import mongoose from "mongoose";

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        {
          error: "Email and Password is Required",
        },
        { status: 400 }
      );
    }
    await dbConnect();
    const existingUser = await UserModel.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        {
          message: "Email already exists",
        },
        { status: 401 }
      );
    }
    await UserModel.create({ email, password });
    return NextResponse.json(
      {
        message: "User registered Successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      {
        message: "Something Went wrong",
      },
      { status: 500 }
    );
  }
}
