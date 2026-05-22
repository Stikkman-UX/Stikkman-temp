"use client";
import { useState, useRef, useCallback } from "react";
import { AssetLoaderContext } from "./AssetLoaderContext";
import GlobalLoader from "./Components/GlobalLoader";

export default function AssetLoader({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLoaded, setIsLoaded] = useState(false);
  const totalAssets = useRef(0);
  const loadedAssets = useRef(0);

  const registerAsset = useCallback(() => {
    totalAssets.current += 1;
  }, []);

  const markAssetReady = useCallback(() => {
    loadedAssets.current += 1;
    if (
      totalAssets.current > 0 &&
      loadedAssets.current >= totalAssets.current
    ) {
      setIsLoaded(true);
    }
  }, []);

  return (
    <AssetLoaderContext.Provider value={{ registerAsset, markAssetReady }}>
      {!isLoaded ? (
        <div className="fixed inset-0 w-full h-full bg-white z-[9999]">
          <GlobalLoader />
        </div>
      ) : (
        children
      )}
    </AssetLoaderContext.Provider>
  );
}
