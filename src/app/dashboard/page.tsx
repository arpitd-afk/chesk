import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import prisma from "@/lib/prisma";

export default async function DashboardRedirect() {
  const session = await auth();

  if (!session) {
    redirect("/login");
  }

  const role = session.user?.role;

  // Find academy slug for multi-tenant routing
  const userWithAcademy = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: { academy: true },
  });

  const slug = userWithAcademy?.academy?.slug || "general";

  switch (role) {
    case "SUPER_ADMIN":
      redirect("/dashboard/super-admin");
    case "ACADEMY_ADMIN":
      redirect(`/academy/${slug}`);
    case "COACH":
      redirect(`/academy/${slug}/coach`);
    case "STUDENT":
      redirect(`/academy/${slug}/student`);
    case "PARENT":
      redirect(`/academy/${slug}/parent`);
    default:
      redirect("/");
  }
}
