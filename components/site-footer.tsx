"use client";
import {useLocale} from "@/components/locale";
export function SiteFooter(){const {t}=useLocale();return <footer className="footer"><div className="shell"><span>© 2026 Ibrahim Berkay Öz</span><span>{t("Selected work · Private code stays private","Seçilmiş çalışmalar · Özel kodlar gizli kalır")}</span></div></footer>}
