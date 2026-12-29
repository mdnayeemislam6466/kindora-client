"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { authClient } from "@/lib/auth-client";
export default function Login(){const router=useRouter();const [email,setEmail]=useState("");const [password,setPassword]=useState("");const [busy,setBusy]=useState(false);
async function submit(e:React.FormEvent){e.preventDefault();if(!email||!password){toast.error("Enter your email and password.");return}setBusy(true);const r=await authClient.signIn.email({email,password});setBusy(false);if(r.error){toast.error(r.error.message||"Login failed");return}toast.success("Welcome back!");router.push("/")}
return <><Navbar/><main className="container-wide grid min-h-[75vh] place-items-center py-12"><form onSubmit={submit} className="card w-full max-w-md p-8"><p className="text-xs font-black uppercase tracking-widest text-emerald-700">WELCOME BACK</p><h1 className="mt-3 text-3xl font-black">Log in to Kindora</h1><label className="mt-7 block text-sm font-semibold">Email<input className="field mt-2" type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><label className="mt-4 block text-sm font-semibold">Password<input className="field mt-2" type="password" value={password} onChange={e=>setPassword(e.target.value)} required/></label><button disabled={busy} className="btn btn-primary mt-6 w-full">{busy?"Signing in...":"Log in"}</button><button type="button" onClick={()=>authClient.signIn.social({provider:"google",callbackURL:"/"})} className="btn btn-soft mt-3 w-full">Continue with Google</button><p className="mt-6 text-center text-sm opacity-70">New to Kindora? <Link className="font-bold text-emerald-700" href="/register">Create account</Link></p></form></main></>}
