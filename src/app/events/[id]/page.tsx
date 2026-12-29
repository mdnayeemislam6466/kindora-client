"use client";
import { useEffect,useState } from "react";
import { useParams,useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { authClient } from "@/lib/auth-client";
import { api } from "@/lib/api";
import type { EventItem } from "@/components/event-card";
const API=process.env.NEXT_PUBLIC_API_URL||"http://localhost:4000";
export default function EventDetails(){const {id}=useParams<{id:string}>();const router=useRouter();const [event,setEvent]=useState<EventItem|null>(null);const [loading,setLoading]=useState(true);const [joining,setJoining]=useState(false);const {data:session}=authClient.useSession();
useEffect(()=>{fetch(`${API}/api/events/${id}`).then(r=>r.json()).then(d=>setEvent(d.event||null)).catch(()=>setEvent(null)).finally(()=>setLoading(false))},[id]);
async function join(){if(!session){router.push("/login");return}setJoining(true);try{await api(`/api/events/${id}/join`,{method:"POST",body:JSON.stringify({})});toast.success("You're on the list. See you there!");const r=await fetch(`${API}/api/events/${id}`);setEvent((await r.json()).event)}catch(e){toast.error(e instanceof Error?e.message:"Could not join event")}finally{setJoining(false)}}
return <><Navbar/><main className="container-wide min-h-[60vh] py-14">{loading?<div className="h-96 animate-pulse rounded-3xl bg-black/5"/>:!event?<p>Event not found. <Link href="/events">Back to events</Link></p>:<div className="mx-auto max-w-4xl"><img src={event.image} alt={event.title} className="h-[360px] w-full rounded-3xl object-cover"/><span className="mt-8 inline-block rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold text-emerald-900">{event.category}</span><h1 className="mt-4 text-4xl font-black">{event.title}</h1><p className="mt-4 opacity-65">⌖ {event.location} · {new Date(event.eventDate).toLocaleString()}</p><p className="mt-7 whitespace-pre-wrap leading-8 opacity-80">{event.description}</p><div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-emerald-50 p-5 text-emerald-950 dark:bg-emerald-950 dark:text-white"><div><b>{event.participantCount||0}</b> people joined{event.maxParticipants?` · ${event.maxParticipants} spots total`:""}</div><button disabled={joining} onClick={join} className="btn btn-primary disabled:opacity-50">{joining?"Joining...":"Join this event"}</button></div></div>}</main><Footer/></>}
