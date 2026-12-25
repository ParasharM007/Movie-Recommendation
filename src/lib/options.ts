import bcrypt from "bcryptjs";
import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import DiscordProvider from "next-auth/providers/discord";
import dbConnect from "./dbConnect";
import UserModel from "@/model/User.modle";

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      id: "credentials",
      name: "Credentials",

      credentials: {
        email: { label: "Email", type: "text ", placeholder: "email" },
        password: { label: "Password", type: "password" },
      },

      async authorize(credentials: any): Promise<any> {
        await dbConnect();
        try {
          //  const user= await UserModel.findOne({email:credentials.identifier})  //Caution
          const user = await UserModel.findOne({ email: credentials.email });
          if (!user) {
            throw new Error("No user found with these credentials");
          }
          if (!user.isVerified) {
            throw new Error("Please Verify your account before login!!");
          }
          if (!user.password) {
            throw new Error("This account was created using OAuth");
          }

          // While checking password, write credentials.password not credentials.identifier.password

          const isPasswordCorrect = await bcrypt.compare(
            credentials.password,
            user?.password,
          );
          if (!isPasswordCorrect) {
            throw new Error("Incorrect Password");
          }
          // put providers: credentials in user schema ( redundant but safe):-
          if (!user.providers?.includes("credentials")) {
            await UserModel.updateOne(
              { _id: user._id },
              { $addToSet: { providers: "credentials" } },
            );
          }

          return {
            _id: user._id.toString(),
            email: user.email,
            isVerified: user.isVerified,
          };
          // return user
        } catch (error: any) {
          throw new Error(error.message);
        }
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),

    DiscordProvider({
      clientId: process.env.DISCORD_CLIENT_ID!,
      clientSecret: process.env.DISCORD_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account }) {
      await dbConnect();
      if (!account) return true;
      console.log("Provider in sign method:- ", account.provider);
      if (account?.provider !== "credentials") {
        let existingUser = await UserModel.findOne({ email: user.email });

        if (!existingUser) {
          existingUser = await UserModel.create({
            email: user.email,
            isVerified: true,
            providers: [account.provider],
          });
        } else {
          //what if user once registered via creds but didn't verified email, now loging in with OAuth:-
          // put providers: google or discord in user schema:-
          await UserModel.updateOne(
            { _id: existingUser._id },
            {
              $set: { isVerified: true },
              ...(!existingUser.providers?.includes(account.provider) && {
                $addToSet: { providers: account.provider },
              }),
            },
          );
          existingUser.isVerified = true;
        }

        // Mutate the user object so the jwt callback receives these values
        user._id = existingUser._id.toString();
        user.isVerified = existingUser.isVerified;
      }
      return true;
    },

    //   async jwt({ token, user }) {     //DB in this caused BUG , session return null
    //   await dbConnect();

    //   // First time sign-in (OAuth or credentials)
    //   if (user?.email) {
    //     const dbUser = await UserModel.findOne({ email: user.email });

    //     if (dbUser) {
    //       token._id = dbUser._id.toString();
    //       token.isVerified = dbUser.isVerified;
    //     }
    //   }

    //   return token;
    // }
    async jwt({ token, user }) {
      if (user) {
        token._id = user._id;
        token.isVerified = user.isVerified;
      }

      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user._id = token._id as string;
        session.user.isVerified = token.isVerified as boolean;
      }
      return session;
    },
  },

  pages: {
    signIn: "/sign-in",
    error: "/auth-error",
  },
  session: {
    strategy: "jwt",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
