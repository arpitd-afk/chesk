import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(req: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const academyId =
      session.user?.role === "SUPER_ADMIN"
        ? searchParams.get("academyId")
        : (session.user as any).academyId;

    if (!academyId) {
      return NextResponse.json(
        { error: "Academy ID missing" },
        { status: 400 },
      );
    }

    const classes = await prisma.class.findMany({
      where: { academyId },
      include: {
        coach: { select: { name: true, avatar: true } },
        _count: { select: { students: true } },
      },
      orderBy: { startTime: "asc" },
    });

    return NextResponse.json(classes);
  } catch (error) {
    console.error("Error fetching classes:", error);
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

    const { title, description, coachId, startTime, endTime, maxStudents } =
      await req.json();
    const academyId = (session.user as any).academyId;

    if (!academyId) {
      return NextResponse.json(
        { error: "Academy context missing" },
        { status: 400 },
      );
    }

    if (!title || !coachId || !startTime || !endTime) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 },
      );
    }

    const newClass = await prisma.class.create({
      data: {
        title,
        description,
        coachId,
        academyId,
        startTime: new Date(startTime),
        endTime: new Date(endTime),
        maxStudents: maxStudents || 20,
      },
    });

    return NextResponse.json(newClass, { status: 201 });
  } catch (error) {
    console.error("Error creating class:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
