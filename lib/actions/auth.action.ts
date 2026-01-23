"use server";
import { db } from "@/firebase/admin";
import { currentUser } from "@clerk/nextjs/server";

export async function syncUser() {
  const user = await currentUser();
  if (!user) return null;

  const { id, firstName, lastName, emailAddresses } = user;
  const name = `${firstName} ${lastName}`;
  const email = emailAddresses[0].emailAddress;

  try {
    const userDoc = await db.collection("users").doc(id).get();
    if (!userDoc.exists) {
      await db.collection("users").doc(id).set({
        name,
        email,
        createdAt: new Date().toISOString(),
      });
    }
    return { id, name, email };
  } catch (error) {
    console.error("Error syncing user:", error);
    return null;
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

    return {
      ...userDoc.data(),
      id: userDoc.id,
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
