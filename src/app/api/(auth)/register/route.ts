import { connectDB } from "@/lib/mongodb";
import { NextResponse } from "next/server";
import { Users } from "@/types/users";
import bcrypt from "bcryptjs";

export async function POST(req: Request) {
  try {
    const userData = await req.json();

    if (!userData.email || !userData.password) {
      return NextResponse.json({ error: "Email and password required" });
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);

    const user: Users = {
      email: userData.email,
      password: hashedPassword,
      role: "user",
      createdAt: new Date(),
    };
    const db = await connectDB();

    const checkIfExist = await db
      ?.collection("users")
      .findOne({ email: userData.email });

    if (checkIfExist) {
      return NextResponse.json({ error: "User Already exists" });
    }

    await db?.collection("users").insertOne(user);

    return NextResponse.json({ message: "User created" });
  } catch (error) {
    return NextResponse.json({
      error: "server error",
    });
  }
}

export async function GET() {
  const db = await connectDB();

  const users = await db
    ?.collection("users")
    .find({}, { projection: { password: 0 } })
    .toArray();

  return NextResponse.json(users);
}
