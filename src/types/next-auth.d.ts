import { DefaultSession } from "next-auth";

declare module "next-auth" {
  interface User {
    role?: string;
    academyId?: string | null;
  }

  interface Session {
    user: {
      id: string;
      role?: string;
      academyId?: string | null;
    } & DefaultSession["user"];
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: string;
    academyId?: string | null;
  }
}
