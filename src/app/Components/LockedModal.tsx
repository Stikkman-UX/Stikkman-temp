"use client";

import { useEffect, useRef, useState } from "react";
import { getLenis } from "./Lenis/ScrollManager";

const LockedModal = ({
  display = false,
  onClose,
}: {
  display?: boolean;
  onClose: () => void;
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const [timeLeft, setTimeLeft] = useState("");

  // Countdown setup
  useEffect(() => {
    const targetTime = new Date("2025-06-07T10:00:00").getTime();

    const interval = setInterval(() => {
      const now = Date.now();
      const diff = targetTime - now;

      if (diff <= 0) {
        setTimeLeft("00:00:00");
        clearInterval(interval);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const formatted =
        String(hours).padStart(2, "0") +
        ":" +
        String(minutes).padStart(2, "0") +
        ":" +
        String(seconds).padStart(2, "0");

      setTimeLeft(formatted);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Lenis scroll lock
  useEffect(() => {
    const lenis = getLenis();
    if (display) {
      lenis?.stop();
    } else {
      lenis?.start();
    }

    // console.log('test log')

    return () => {
      lenis?.start();
    };
  }, [display]);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        onClose();
      }
    };

    if (display) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [display, onClose]);

  // Escape to close
  useEffect(() => {
    const handleEsc = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (display) {
      document.addEventListener("keydown", handleEsc);
    }

    return () => {
      document.removeEventListener("keydown", handleEsc);
    };
  }, [display, onClose]);

  if (!display) return null;

  return (
    <div className="locked-modal lowercase fixed w-dvh h-dvh inset-0 bg-[#34343b94] z-[9999] flex justify-center items-center text-[rgb(57,43,85)]">
      <div
        ref={modalRef}
        className="relative bg-white py-16 px-10 rounded-2xl shadow-lg w-[90%] max-w-md flex flex-col justify-center items-center"
      >
        <button
          className="absolute top-6 right-4"
          onClick={onClose}
        >
          <svg width="15" height="16" viewBox="0 0 17 18" fill="gray" xmlns="http://www.w3.org/2000/svg">
          <g id="Group 532">
          <rect id="Rectangle 1305" x="2.181" y="0.93277" width="20.1564" height="2.2905" rx="1.14525" transform="rotate(45 2.181 0.93277)"/>
          <rect id="Rectangle 1306" x="0.561646" y="15.4547" width="20.1564" height="2.2905" rx="1.14525" transform="rotate(-45 0.561646 15.4547)"/>
          <rect id="Rectangle 1307" x="0.561646" y="15.2671" width="20.1564" height="2.2905" rx="1.14525" transform="rotate(-45 0.561646 15.2671)"/>
          </g>
          </svg>
        </button>
        <h2 className="text-xl font-semibold mb-2 text-[rgb(94,62,158)]">
          This part of the site experience is locked
        </h2>
        <img
          src="/lock animation.gif"
          alt="Lock gif"
          className="object-cover w-40 h-40"
        />
        <p className="text-lg mt-2 text-center text-[rgb(94,62,158)]">
          Will get unlocked in{" "}
          <span className="font-semibold"> {timeLeft}</span>
        </p>
      </div>
    </div>
  );
};

export default LockedModal;
