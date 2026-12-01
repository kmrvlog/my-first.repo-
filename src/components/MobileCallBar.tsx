import Link from "next/link";
import { siteConfig } from "@/config/site";
import { PhoneIcon } from "./PhoneLink";

/** Sticky bottom bar on mobile – most locksmith leads are phone calls from mobile searches. */
export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-slate-200 bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.08)] sm:hidden">
      <a href={`tel:${siteConfig.phoneE164}`} className="flex items-center justify-center gap-2 bg-accent-500 py-3.5 font-semibold text-white">
        <PhoneIcon className="h-5 w-5" /> Call Now
      </a>
      <Link href="/booking" className="flex items-center justify-center py-3.5 font-semibold text-brand-900">
        Book Online
      </Link>
    </div>
  );
}
