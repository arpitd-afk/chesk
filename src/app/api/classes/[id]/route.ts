import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET(
  req: Request,
  props: { params: Promise<{ id: string }> },
) {
  const params = await props.params;
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const classData = await prisma.class.findUnique({
      where: { id: params.id },
      include: {
        coach: { select: { name: true, avatar: true } },
        academy: { select: { name: true, slug: true } },
        _count: { select: { students: true } },
      },
    });

    if (!classData) {
      return NextResponse.json({ error: "Class not found" }, { status: 404 });
    }

    return NextResponse.json(classData);
  } catch (error) {
    console.error("Error fetching class details:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function PATCH(
  req: Request,
  props: { params: Promise<{ id: string }> },
) {
  const params = await props.params;
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { pgn, status, notes } = await req.json();

    // Check if the user is authorized to update (Coach or Academy Admin)
    const existingClass = await prisma.class.findUnique({
      where: { id: params.id },
      select: { coachId: true, academyId: true },
    });

    if (!existingClass) {
      return NextResponse.json({ error: "Class not found" }, { status: 404 });
    }

    const isAuthorized =
      session.user?.role === "SUPER_ADMIN" ||
      ((session.user as any).academyId === existingClass.academyId &&
        (session.user?.role === "ACADEMY_ADMIN" ||
          session.user?.id === existingClass.coachId));

    if (!isAuthorized) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const updatedClass = await prisma.class.update({
      where: { id: params.id },
      data: { pgn, status, notes },
    });

    return NextResponse.json(updatedClass);
  } catch (error) {
    console.error("Error updating class session:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
