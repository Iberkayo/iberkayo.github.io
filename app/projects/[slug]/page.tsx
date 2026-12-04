import type {Metadata} from "next";
import {notFound} from "next/navigation";
import {projects} from "@/data/projects";
import {CaseStudy} from "@/components/portfolio";
export const dynamicParams=false;
export function generateStaticParams(){return projects.map(p=>({slug:p.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const p=projects.find(p=>p.slug===slug);return p?{title:p.title,description:p.approach}:{title:"Project not found"}}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=projects.find(p=>p.slug===slug);if(!p)notFound();return <CaseStudy p={p}/>}
