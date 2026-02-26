import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session || session.user?.role !== "SUPER_ADMIN") {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const [academyCount, userCount, activeGamesCount] = await Promise.all([
      prisma.academy.count(),
      prisma.user.count(),
      prisma.game.count({ where: { result: "ONGOING" } }),
    ]);

    // Simple revenue calculation logic (sum of active subscription prices)
    const subscriptions = await prisma.subscription.findMany({
      where: { status: "ACTIVE" },
      select: { price: true },
    });
    const monthlyRevenue = subscriptions.reduce(
      (acc: any, curr: any) => acc + curr.price,
      0,
    );

    return NextResponse.json({
      academies: academyCount,
      users: userCount,
      revenue: monthlyRevenue,
      activeGames: activeGamesCount,
      // Hardcoded changes for now as we don't have historical data tracking yet
      changes: {
        academies: "+8 this month",
        users: "+156 this month",
        revenue: "+22% vs last month",
        activeGames: "+45 today",
      },
    });
  } catch (error) {
    console.error("Error fetching super admin stats:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
