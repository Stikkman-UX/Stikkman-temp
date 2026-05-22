"use client";
import { createContext, useContext } from "react";

type AssetLoaderContextType = {
  registerAsset: () => void;
  markAssetReady: () => void;
};

export const AssetLoaderContext = createContext<AssetLoaderContextType>({
  registerAsset: () => {},
  markAssetReady: () => {},
});

export const useAssetLoader = () => useContext(AssetLoaderContext);
