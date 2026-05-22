"use client";
import { useEffect, useRef } from "react";
import { useAssetLoader } from "./AssetLoaderContext";

export default function TrackedAsset({
  children,
  type,
}: {
  children: React.ReactElement;
  type: "img" | "video";
}) {
  const wrapperRef = useRef<HTMLSpanElement>(null);
  const { registerAsset, markAssetReady } = useAssetLoader();

  useEffect(() => {
    registerAsset(); // Dynamically increase total

    const el = wrapperRef.current?.querySelector(type);
    if (!el) {
      markAssetReady(); // still count it to avoid loader hanging
      return;
    }

    const onLoad = () => markAssetReady();
    const onError = () => markAssetReady();

    if (type === "img") {
      const img = el as HTMLImageElement;
      if (img.complete && img.naturalWidth > 0) {
        markAssetReady();
      } else {
        img.addEventListener("load", onLoad);
        img.addEventListener("error", onError);
      }
    } else if (type === "video") {
      const video = el as HTMLVideoElement;
      if (video.readyState >= 3) {
        markAssetReady();
      } else {
        video.addEventListener("loadeddata", onLoad);
        video.addEventListener("error", onError);
      }
    }

    return () => {
      el?.removeEventListener("load", onLoad);
      el?.removeEventListener("error", onError);
      el?.removeEventListener("loadeddata", onLoad);
    };
  }, []);

  return (
    <span ref={wrapperRef} style={{ display: "contents" }}>
      {children}
    </span>
  );
}
