import type {Metadata} from "next";
import {Geist,Geist_Mono} from "next/font/google";
import {SiteHeader} from "@/components/site-header";
import {SiteFooter} from "@/components/site-footer";
import {LocaleProvider} from "@/components/locale";
import "./globals.css";
const geistSans=Geist({variable:"--font-geist-sans",subsets:["latin"]});
const geistMono=Geist_Mono({variable:"--font-geist-mono",subsets:["latin"]});
export const metadata:Metadata={title:{default:"Ibrahim Berkay Öz — Data Scientist & AI Engineer",template:"%s — Ibrahim Berkay Öz"},description:"Selected work across data science, AI engineering and independent product development.",metadataBase:new URL("https://iberkayo.github.io"),openGraph:{title:"Ibrahim Berkay Öz — Data Scientist & AI Engineer",description:"From data and intelligence to real-world products.",url:"https://iberkayo.github.io",type:"website"}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body className={geistSans.variable+" "+geistMono.variable}><LocaleProvider><SiteHeader/><main id="main-content" tabIndex={-1}>{children}</main><SiteFooter/></LocaleProvider></body></html>}
