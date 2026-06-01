import { NextResponse } from "next/server";
import { SignJWT } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET || "vanguard-secret-key-123");
const LOCAL_ADMIN_USERNAME = process.env.LOCAL_ADMIN_USERNAME;
const LOCAL_ADMIN_PASSWORD = process.env.LOCAL_ADMIN_PASSWORD;

async function createToken(payload: { id: string; name: string; role: "admin" | "user" }) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("7d")
    .sign(JWT_SECRET);
}

function withAuthCookie(response: NextResponse, token: string) {
  response.cookies.set({
    name: "vanguard_token",
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  return response;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";

    if (!LOCAL_ADMIN_USERNAME || !LOCAL_ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Akun admin lokal belum dikonfigurasi" }, { status: 500 });
    }

    if (!username || !password) {
      return NextResponse.json({ error: "Username dan password wajib diisi" }, { status: 400 });
    }

    if (username !== LOCAL_ADMIN_USERNAME || password !== LOCAL_ADMIN_PASSWORD) {
      return NextResponse.json({ error: "Username atau password salah" }, { status: 401 });
    }

    const token = await createToken({
      id: "local-admin",
      name: "Administrator",
      role: "admin",
    });

    return withAuthCookie(
      NextResponse.json({ success: true, user: { name: "Administrator", role: "admin" } }),
      token
    );
  } catch (error) {
    console.error("Login error:", error);
    return NextResponse.json({ error: "Terjadi kesalahan server" }, { status: 500 });
  }
}
