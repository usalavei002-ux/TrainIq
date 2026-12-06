import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      activeRole: "athlete" | "coach";
    };
  }

  interface User {
    id: string;
    activeRole: "athlete" | "coach";
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    activeRole: "athlete" | "coach";
  }
}

const abc: number = "hello"