
"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { getLenis } from "./Lenis/ScrollManager";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

export default function ScrollToTop() {
    const pathname = usePathname();
    const lenis = getLenis();

  useEffect(() => {
    if(lenis) lenis.scrollTo(0, { offset: 0, duration: 0, immediate: true });
    // ScrollTrigger.refresh();

    // if(pathname === '/') gsap.set('.video-parent', { position: 'relative', bottom: 'auto', transform: 'translateY(30%)' });
  }, [pathname]);

  return null;
}
