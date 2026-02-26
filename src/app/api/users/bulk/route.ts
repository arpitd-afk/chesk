import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (
      !session ||
      (session.user?.role !== "SUPER_ADMIN" &&
        session.user?.role !== "ACADEMY_ADMIN")
    ) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { users } = await req.json();
    if (!Array.isArray(users)) {
      return NextResponse.json(
        { error: "Invalid data format" },
        { status: 400 },
      );
    }

    const academyId = (session.user as any).academyId;
    const results = [];

    for (const u of users) {
      try {
        const hashedPassword = await bcrypt.hash(u.password || "Chess123!", 12);
        const user = await prisma.user.create({
          data: {
            name: u.name,
            email: u.email,
            password: hashedPassword,
            role: u.role || "STUDENT",
            academyId: academyId,
          },
        });
        results.push({ email: u.email, status: "success" });
      } catch (e) {
        results.push({
          email: u.email,
          status: "error",
          message: (e as any).message,
        });
      }
    }

    return NextResponse.json({ results });
  } catch (error) {
    console.error("Bulk import failed:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
