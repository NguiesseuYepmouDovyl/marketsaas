import "server-only";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/session";
import type { User, Store } from "@/generated/prisma/client";

export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  if (!session?.userId) return null;
  const user = await prisma.user.findUnique({ where: { id: session.userId } });
  return user;
}

export type UserWithStore = User & { store: Store | null };

export async function getCurrentUserWithStore(): Promise<UserWithStore | null> {
  const session = await getSession();
  if (!session?.userId) return null;
  return prisma.user.findUnique({
    where: { id: session.userId },
    include: { store: true },
  });
}

export async function requireUser(): Promise<UserWithStore> {
  const user = await getCurrentUserWithStore();
  if (!user) {
    redirect("/connexion");
  }
  return user;
}

export async function requireStore(): Promise<{
  user: UserWithStore;
  store: Store;
}> {
  const user = await requireUser();
  if (!user.store) {
    redirect("/tableau-de-bord/boutique/nouvelle");
  }
  return { user, store: user.store };
}
