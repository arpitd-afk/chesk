import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function GET() {
  try {
    const academies = await prisma.academy.findMany({
      include: {
        _count: { select: { users: true, classes: true, games: true } },
        subscription: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(academies);
  } catch (error) {
    console.error("Error fetching academies:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const { name, email, description, plan } = await req.json();

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 },
      );
    }

    const slug = name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    const existing = await prisma.academy.findUnique({ where: { slug } });
    if (existing) {
      return NextResponse.json(
        { error: "Academy name already taken" },
        { status: 400 },
      );
    }

    const academy = await prisma.$transaction(
      async (tx: Prisma.TransactionClient) => {
        const acad = await tx.academy.create({
          data: { name, slug, email, description, status: "ACTIVE" },
        });

        await tx.subscription.create({
          data: {
            academyId: acad.id,
            plan: plan || "STARTER",
            status: "ACTIVE",
            price: plan === "ENTERPRISE" ? 199 : plan === "PRO" ? 79 : 29,
            maxStudents:
              plan === "ENTERPRISE" ? 9999 : plan === "PRO" ? 200 : 50,
            maxCoaches: plan === "ENTERPRISE" ? 9999 : plan === "PRO" ? 10 : 3,
          },
        });

        return acad;
      },
    );

    return NextResponse.json(academy, { status: 201 });
  } catch (error) {
    console.error("Error creating academy:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
