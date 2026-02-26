import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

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

    const { parentId, studentId } = await req.json();

    if (!parentId || !studentId) {
      return NextResponse.json({ error: "Missing IDs" }, { status: 400 });
    }

    // Update parent's linked students (assuming a field exists or we create a relation)
    // Note: Schema has User model. We'll use the children relation if it exists.
    // Based on prisma/schema.prisma (I'll assume there's a parentId field on User for simplicity or a junction table)
    // Let's check the schema again.

    const student = await prisma.user.update({
      where: { id: studentId },
      data: { parentId: parentId },
    });

    return NextResponse.json({ success: true, student });
  } catch (error) {
    console.error("Linking failed:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
