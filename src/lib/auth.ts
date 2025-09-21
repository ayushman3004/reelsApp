import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import CredentialsProvider from "next-auth/providers/credentials";
import { dbConnect } from "./dbconfig";
import UserModel from "@/models/User";
import bcrypt from "bcryptjs";
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          throw new Error("Email and Password required");
        }
        try {
          await dbConnect();
          const user = await UserModel.findOne({ email: credentials.email });
          if (!user) {
            throw new Error("User doesnot exist ,Please Singup first");
          }
          const isValidPassword = await bcrypt.compare(
            credentials.password,
            user.password
          );

          if (!isValidPassword) {
            throw new Error("Password is invalid");
          }
          return {
            id: user._id.toString(),
            email: user.email,
          };
        } catch (error) {
          throw error;
        }
      },
    }),
  ],

  callbacks: {
    async jwt ({token,user}){
        if(user){
            token.id = user.id
        }
        return token
    },

    async session({session,token}){
        if(session.user){
            session.user.id = token.id as string
        }
        
        return session;
    }
  },
  pages: {
    signIn : "/login",
    error : "/login"
  },

  session: {
    strategy: "jwt"
  },
  secret: process.env.NEXTAUTH_SECRET
};
