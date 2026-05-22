"use client";
import { useEffect } from "react";
import { initLenis } from "./ScrollManager";

export default function LenisProvider() {
  useEffect(() => {
    initLenis();
  }, []);

  return null;
}
