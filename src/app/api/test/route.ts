import { NextResponse } from "next/server";
import { adminDB } from "@/lib/firebase/admin";

export async function GET() {
  try {
    await adminDB.collection("test").doc("server-test").set({ working: true });
    const testDoc = await adminDB.collection("test").doc("server-test").get();
    return NextResponse.json({ message: "Firebase Admin working!", data: testDoc.data() || null });
  } catch (error: any) {
    return NextResponse.json({ message: "Firebase Admin failed!", error: error.message }, { status: 500 });
  }
}
