import GoogleProvider from "next-auth/providers/google";
import connectDB from "../config/db_config";
import User from "../models/User";

export const authOptions = {
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          prompt: "consent",
          access_type: "offline",
          response_type: "code",
        },
      },
    }),
  ],
  callbacks: {
    // Invoked on successful signin
    async signIn({ profile }) {
      // 1. Connect To DB
      await connectDB();
      // 2. Check if user exist
      const userExist = await User.findOne({ email: profile.email });
      // 3. If Not, Then add user to database
      if (!userExist) {
        // Truncate username if too long
        const username = profile.name.slice(0, 20);
        await User.create({
          email: profile.email,
          username: username,
          image: profile.picture,
        });
      }
      // 4. Return true to allow sign in
      return true;
    },

    // Modifies the session object
    async session({ session }) {
      // 1.Get User From DB
      const user = await User.findOne({ email: session.user.email });
      // 2. Assign the user id to the session
      session.user.id = user._id.toString();
      // 3. return session
      return session;
    },
  },
};
