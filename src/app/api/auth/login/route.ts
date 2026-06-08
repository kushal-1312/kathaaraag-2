import bcrypt from "bcryptjs";
import { createToken } from "@/lib/jwt";
import { cookies } from "next/headers";

export async function POST(req: Request) {
  const body = await req.json();

  const username = body.username;
  const password = body.password;

  if (username !== process.env.ADMIN_USERNAME) {
    return Response.json(
      { success: false },
      { status: 401 }
    );
  }

const valid = await bcrypt.compare(
  password,
  process.env.ADMIN_PASSWORD_HASH!
);

  if (!valid) {
    return Response.json(
      { success: false },
      { status: 401 }
    );
  }

  const token = createToken(username);

  const cookieStore = await cookies();

  cookieStore.set(
    "kr_admin_token",
    token,
    {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 60 * 60 * 24 * 7,
      path: "/"
    }
  );

  return Response.json({
    success: true
  });
}