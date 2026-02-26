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

    const where: any = {};
    if (academyId) where.academyId = academyId;

    const tournaments = await prisma.tournament.findMany({
      where,
      include: {
        _count: { select: { players: true } },
        players: {
          include: {
            player: { select: { name: true, avatar: true, rating: true } },
          },
          orderBy: { score: "desc" },
        },
      },
      orderBy: { startDate: "asc" },
    });

    return NextResponse.json(tournaments);
  } catch (error) {
    console.error("Error fetching tournaments:", error);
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

    const { tournamentId } = await req.json();

    if (!tournamentId) {
      return NextResponse.json(
        { error: "Tournament ID required" },
        { status: 400 },
      );
    }

    const registration = await prisma.tournamentPlayer.create({
      data: {
        tournamentId,
        playerId: session.user?.id as string,
      },
    });

    return NextResponse.json(registration);
  } catch (error) {
    console.error("Error registering for tournament:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
