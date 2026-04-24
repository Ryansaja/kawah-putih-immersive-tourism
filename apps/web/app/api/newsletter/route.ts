import { NextResponse } from "next/server";
export async function POST(req: Request){ const body = await req.json().catch(()=>({})); if(!body.email || !String(body.email).includes("@")) return NextResponse.json({error:"Invalid email"},{status:400}); return NextResponse.json({ ok:true, provider: process.env.NEXT_PUBLIC_SUPABASE_URL ? "supabase-ready" : "local-demo" }); }
