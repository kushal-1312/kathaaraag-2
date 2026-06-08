import { cookies } from "next/headers";
import { verifyToken } from "./jwt";

export async function getAdminUser() {
  const cookieStore = await cookies();

  const token =
    cookieStore.get("kr_admin_token")?.value;

  if (!token) {
    return null;
  }

  return verifyToken(token);
}