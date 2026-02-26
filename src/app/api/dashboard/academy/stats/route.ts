import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    const session = await auth();
    const academyId = session?.user?.academyId;

    if (!session || !academyId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [studentCount, coachCount, classCount, gameCount] = await Promise.all(
      [
        prisma.user.count({ where: { academyId, role: "STUDENT" } }),
        prisma.user.count({ where: { academyId, role: "COACH" } }),
        prisma.class.count({
          where: {
            academyId,
            startTime: {
              gte: new Date(
                new Date().setDate(new Date().getDate() - new Date().getDay()),
              ), // Start of week
              lte: new Date(
                new Date().setDate(
                  new Date().getDate() - new Date().getDay() + 6,
                ),
              ), // End of week
            },
          },
        }),
        prisma.game.count({
          where: {
            academyId,
            createdAt: {
              gte: new Date(new Date().setHours(0, 0, 0, 0)), // Start of today
            },
          },
        }),
      ],
    );

    return NextResponse.json({
      students: studentCount,
      coaches: coachCount,
      classesThisWeek: classCount,
      gamesToday: gameCount,
      changes: {
        students: "+12 this month",
        coaches: "+2 this month",
        classes: "+3 vs last week",
        games: "+12 vs yesterday",
      },
    });
  } catch (error) {
    console.error("Error fetching academy stats:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
