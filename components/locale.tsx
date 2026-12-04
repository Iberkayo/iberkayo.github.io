"use client";
import {createContext,useContext,useEffect,useState,type ReactNode} from "react";
type Lang="en"|"tr";
const Context=createContext<{lang:Lang;setLang:(lang:Lang)=>void}>({lang:"en",setLang:()=>{}});
export function LocaleProvider({children}:{children:ReactNode}){
 const [lang,update]=useState<Lang>("en");
 useEffect(()=>{try{if(localStorage.getItem("portfolio-lang")==="tr")update("tr")}catch{}},[]);
 useEffect(()=>{document.documentElement.lang=lang},[lang]);
 function setLang(value:Lang){update(value);try{localStorage.setItem("portfolio-lang",value)}catch{}}
 return <Context.Provider value={{lang,setLang}}>{children}</Context.Provider>
}
export function useLocale(){const {lang,setLang}=useContext(Context);return {lang,setLang,t:(en:string,tr:string)=>lang==="tr"?tr:en}}
