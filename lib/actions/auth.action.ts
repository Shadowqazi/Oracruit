"use server";
import { db } from "@/firebase/admin";
import { SignInParams, SignUpParams, User, UserRole } from "@/types";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

export async function syncUser() {
  const user = await currentUser();
  if (!user) return null;

  const { id, firstName, lastName, emailAddresses } = user;
  const name = `${firstName || ""} ${lastName || ""}`.trim();
  const email = emailAddresses[0].emailAddress;

  try {
    const userDoc = await db.collection("users").doc(id).get();
    if (!userDoc.exists) {
      const newUser: User = {
        id,
        name,
        firstName: firstName || "",
        lastName: lastName || "",
        email,
        onboardingCompleted: false,
        createdAt: new Date().toISOString(),
      };
      await db.collection("users").doc(id).set(newUser);
      return newUser;
    }
    const data = userDoc.data();
    return {
      id: userDoc.id,
      name: data?.name || name,
      firstName: data?.firstName || firstName || "",
      lastName: data?.lastName || lastName || "",
      email: data?.email || email,
      onboardingCompleted: !!data?.onboardingCompleted,
      createdAt: data?.createdAt || new Date().toISOString(),
      role: data?.role,
    } as User;
  } catch (error) {
    console.error("Error syncing user:", error);
    return null;
  }
}

export async function completeOnboarding(data: {
  firstName: string;
  lastName: string;
  role: UserRole;
}) {
  const user = await currentUser();
  if (!user) throw new Error("Unauthorized");

  const name = `${data.firstName} ${data.lastName}`.trim();

  try {
    await db.collection("users").doc(user.id).update({
      firstName: data.firstName,
      lastName: data.lastName,
      name,
      role: data.role,
      onboardingCompleted: true,
    });
    revalidatePath("/");
    return { success: true };
  } catch (error) {
    console.error("Error completing onboarding:", error);
    throw error;
  }
}

export async function updateUserProfile(data: Partial<User>) {
  const user = await currentUser();
  if (!user) throw new Error("Unauthorized");

  try {
    await db.collection("users").doc(user.id).update(data);
    return { success: true };
  } catch (error) {
    console.error("Error updating profile:", error);
    throw error;
  }
}

export async function getCurrentUser(): Promise<User | null> {
  const user = await currentUser();
  if (!user) return null;

  try {
    const userDoc = await db.collection("users").doc(user.id).get();
    if (!userDoc.exists) {
      // If user exists in Clerk but not in Firestore, sync them
      return await syncUser();
    }

    const data = userDoc.data();
    return {
      id: userDoc.id,
      name: data?.name || "",
      firstName: data?.firstName || "",
      lastName: data?.lastName || "",
      email: data?.email || "",
      onboardingCompleted: !!data?.onboardingCompleted,
      createdAt: data?.createdAt || new Date().toISOString(),
      role: data?.role,
    } as User;
  } catch (error) {
    console.error("Error getting current user:", error);
    return null;
  }
}

export async function isAuthenticated() {
  const user = await currentUser();
  return !!user;
}

// Legacy Firebase functions - kept for reference or removed if not needed
export async function signUp(params: SignUpParams) {
  return { success: false, message: "Use Clerk for Sign Up" };
}

export async function signIn(params: SignInParams) {
  return { success: false, message: "Use Clerk for Sign In" };
}

export async function logOut() {
  return { success: true };
}
