"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, Leaf } from "lucide-react";
import { ThemeToggle } from "./theme-toggle";
import { authClient } from "@/lib/auth-client";
export function Navbar(){
 const [open,setOpen]=useState(false);
 const {data:session}=authClient.useSession();
 const user=session?.user;
 async function logout(){ await authClient.signOut(); location.href="/"; }
 return <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-[var(--bg)]/90 backdrop-blur">
  <div className="container-wide flex h-[76px] items-center justify-between">
   <Link href="/" className="flex items-center gap-2 text-xl font-black tracking-tight"><span className="grid h-9 w-9 place-items-center rounded-xl bg-forest text-white"><Leaf size={20}/></span>kindora<span className="text-emerald-700">.</span></Link>
   <nav className="hidden items-center gap-7 text-sm font-semibold md:flex"><Link href="/events">Upcoming events</Link><a href="/#how">How it works</a><a href="/#about">About</a></nav>
   <div className="hidden items-center gap-3 md:flex"><ThemeToggle/>{user?<><Link href="/create-event" className="btn btn-primary">Create event</Link><div className="group relative"><button className="h-10 w-10 overflow-hidden rounded-full bg-emerald-100" title={user.name}>{user.image?<img src={user.image} alt="" className="h-full w-full object-cover"/>:user.name?.[0]}</button><div className="absolute right-0 top-11 hidden w-48 rounded-xl border bg-[var(--bg)] p-2 shadow-xl group-hover:block"><p className="px-3 py-2 text-sm font-bold">{user.name}</p><Link className="block rounded-lg px-3 py-2 text-sm hover:bg-black/5" href="/create-event">Create event</Link><Link className="block rounded-lg px-3 py-2 text-sm hover:bg-black/5" href="/manage-events">Manage events</Link><Link className="block rounded-lg px-3 py-2 text-sm hover:bg-black/5" href="/joined-events">Joined events</Link><Link className="block rounded-lg px-3 py-2 text-sm hover:bg-black/5" href="/profile">Profile</Link><button onClick={logout} className="w-full rounded-lg px-3 py-2 text-left text-sm text-red-600 hover:bg-red-50">Logout</button></div></div></>:<Link href="/login" className="btn btn-primary">Log in <span>↗</span></Link>}</div>
   <div className="flex items-center gap-2 md:hidden"><ThemeToggle/><button className="p-2" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div>
  </div>
  {open&&<div className="container-wide grid gap-3 pb-5 md:hidden"><Link href="/events">Upcoming events</Link>{user?<><Link href="/create-event">Create event</Link><Link href="/manage-events">Manage events</Link><Link href="/joined-events">Joined events</Link><Link href="/profile">Profile</Link><button onClick={logout} className="text-left">Logout</button></>:<Link href="/login">Login / Register</Link>}</div>}
 </header>;
}
