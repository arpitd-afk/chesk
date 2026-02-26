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
    const academyId = (session.user as any).academyId;

    if (!academyId && session.user?.role !== "SUPER_ADMIN") {
      return NextResponse.json(
        { error: "Academy ID required" },
        { status: 400 },
      );
    }

    const where: any = {};
    if (academyId) where.academyId = academyId;

    const assignments = await prisma.assignment.findMany({
      where,
      include: {
        coach: { select: { name: true } },
        _count: { select: { submissions: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(assignments);
  } catch (error) {
    console.error("Error fetching assignments:", error);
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

    const role = session.user?.role;
    if (
      role !== "SUPER_ADMIN" &&
      role !== "ACADEMY_ADMIN" &&
      role !== "COACH"
    ) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const {
      title,
      description,
      pgn,
      instructions,
      dueDate,
      academyId: targetAcademyId,
    } = await req.json();
    const finalAcademyId = targetAcademyId || (session.user as any).academyId;

    if (!finalAcademyId) {
      return NextResponse.json(
        { error: "Academy ID required" },
        { status: 400 },
      );
    }

    const assignment = await prisma.assignment.create({
      data: {
        title,
        description,
        pgn,
        instructions,
        dueDate: dueDate ? new Date(dueDate) : null,
        academyId: finalAcademyId,
        coachId: session.user?.id as string,
      },
    });

    return NextResponse.json(assignment);
  } catch (error) {
    console.error("Error creating assignment:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
