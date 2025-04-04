import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { singInSerivce } from "@/services/signInService";

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: {},
        password: {},
      },
      authorize: async (credentials) => {
        const sdfgl = credentials;
        console.log(sdfgl);
        try {
          const user = await singInSerivce(credentials);
          // if (!user) {
          //   throw new Error("Invalid credentials");
          // }
          console.log(" User : ", user);

          return user;
        } catch (error) {
          console.error("Error in authorize:", error);
          return null;
        }
      },
    }),
  ],

  secret: process.env.AUTH_SECRET,
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/login",
  },

  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.user = user;
      }
      return token;
    },
    session: async ({ session, token }) => {
      if (token && token.user) {
        session.user = token.user;
      }
      console.log("Token : ", token);
      console.log("Session token : ", session);
      return session;
    },
  },
});
