import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import bcrypt from "bcryptjs";

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const role = searchParams.get("role");
    const academyId =
      session.user?.role === "SUPER_ADMIN"
        ? searchParams.get("academyId")
        : (session.user as any).academyId;

    const where: any = {};
    if (role) where.role = role;
    if (academyId) where.academyId = academyId;

    const users = await prisma.user.findMany({
      where,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        rating: true,
        isActive: true,
        createdAt: true,
        avatar: true,
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(users);
  } catch (error) {
    console.error("Error fetching users:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { name, email, password, role, academyId } = await req.json();

    // Only allow ACADEMY_ADMIN or SUPER_ADMIN to create users
    if (
      session.user?.role !== "SUPER_ADMIN" &&
      session.user?.role !== "ACADEMY_ADMIN"
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    // Academy admins can only create users for their own academy
    const targetAcademyId =
      session.user?.role === "SUPER_ADMIN"
        ? academyId
        : (session.user as any).academyId;

    if (!email || !name || !role) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json(
        { error: "Email already taken" },
        { status: 400 },
      );
    }

    const hashedPassword = password
      ? await bcrypt.hash(password, 12)
      : undefined;

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
        academyId: targetAcademyId,
      },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error("Error creating user:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
