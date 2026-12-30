"use client";
import {useLocale} from "@/components/locale";
export function SiteFooter(){const {t}=useLocale();return <footer className="footer"><div className="shell"><span>© 2026 İbrahim Berkay Öz</span><span>{t("İzmir, Türkiye","İzmir, Türkiye")}</span></div></footer>}
