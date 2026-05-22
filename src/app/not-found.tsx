// app/not-found.tsx
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "A Global UI UX Agency | Stikkman UX",
  description:
    "A Global UI UX Agency. Stikkman UX integrates behavioral psychology to create meaningful, inclusive and intuitive digital experience. 100M+ Lives Touched.",
};

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black flex flex-col items-center justify-center text-center">
      <h1 className="text-4xl font-bold text-white ">404 - Page Not Found</h1>
      <p className="mt-2 text-lg text-white ">
        The page you’re looking for doesn’t exist or has been moved.
      </p>
    </div>
  );
}
