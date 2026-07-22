import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { connectDB } from "@/dbConfig/Dbconfig";
import User from "@/Models/User";
import bcrypt from "bcryptjs";

 const handler= NextAuth({
  providers: [
    CredentialsProvider({
       name: "Credentials",

      async authorize(credentials) {
        await connectDB();
        if (!credentials?.email || !credentials?.password) return null;

        try {
           //find user by email
        const user = await User.findOne({ email: credentials.email });
        if (!user) {
          throw new Error("No user found with this email");
        }

        const isValid = await bcrypt.compare(
          credentials.password,
          user.password,
        );
        if (!isValid) {
          throw new Error("Incorrect Password");
        }

        return {
          id: user._id.toString(),
          name: user.username,
          email: user.email,
          isAdmin: user.isAdmin,
        };

        } catch (error) {
           throw new Error(error.message);
        }

      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
   callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user._id;
         token.isAdmin = user.isAdmin;
      }

      return token;
    },

    async session({ session, token }) {
      session.user.id = token.id;
       session.user.isAdmin = token.isAdmin;
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  //pages: { signIn: "/" },
});

export { handler as GET, handler as POST };



