import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export async function POST(req: Request) {
  try {
    const { name, email, password, academyName } = await req.json();

    if (!name || !email || !password || !academyName) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 },
      );
    }

    // Check if user already exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json(
        { error: "Email already registered" },
        { status: 400 },
      );
    }

    // Create slug from academy name
    const slug = academyName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    // Check if slug exists
    const existingAcademy = await prisma.academy.findUnique({
      where: { slug },
    });
    if (existingAcademy) {
      return NextResponse.json(
        { error: "Academy name already taken" },
        { status: 400 },
      );
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Create academy and user in a transaction
    const result = await prisma.$transaction(
      async (tx: Prisma.TransactionClient) => {
        const academy = await tx.academy.create({
          data: {
            name: academyName,
            slug,
            status: "ACTIVE",
            email,
          },
        });

        // Create default subscription
        await tx.subscription.create({
          data: {
            academyId: academy.id,
            plan: "STARTER",
            status: "TRIAL",
            price: 0,
            maxStudents: 50,
            maxCoaches: 5,
            endDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days trial
          },
        });

        const user = await tx.user.create({
          data: {
            name,
            email,
            password: hashedPassword,
            role: "ACADEMY_ADMIN",
            academyId: academy.id,
          },
        });

        return { academy, user };
      },
    );

    return NextResponse.json(
      {
        message: "Account created successfully",
        academyId: result.academy.id,
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Registration error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
