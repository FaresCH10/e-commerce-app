import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { Users } from "@/types/users";

export async function POST(req: Request) {
  try {
    const userData = await req.json();
    const { email, password } = userData;

    if (!email || !password) {
      return NextResponse.json({
        error: "Email and password required",
      });
    }

    const db = await connectDB();

    const user: Users = await db?.collection("users").findOne({ email: email });

    if (!user) {
      return NextResponse.json({
        error: "email not found",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return NextResponse.json({
        error: "password doesn't match",
      });
    }

    return NextResponse.json({
      message: "login successul",
      user: {
        id: user._id,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    return NextResponse.json({
      error: "server error",
    });
  }
}
