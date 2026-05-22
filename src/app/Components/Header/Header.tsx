"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

import instaLogo from "./assets/instagram-icon logo.png";
import linkedInLogo from "./assets/linkedin logo.png";
import looperLogo from "./assets/Medium logo.png";
import behanceLogo from "./assets/Behance logo.png";
import xLogo from "./assets/X.png";

import styles from "./Header.module.css";
import StikkmanLogo from "./subcomponents/StikkmanLogo";
import { getLenis } from "../Lenis/ScrollManager";

gsap.registerPlugin(ScrollTrigger);

const IconArrow = ({ className }: { className?: string }) => {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="16px" height="16px" className={className} viewBox="0 0 24 24"><path fill="currentColor" d="m12 15.4l-6-6L7.4 8l4.6 4.6L16.6 8L18 9.4z" /></svg>
  )
}

interface HeaderProps {
  sections?: {
    clsName: string;
    title: string;
    desktopOffset?: number;
    mobileOffset?: number;
    whiteBackground?: boolean;
  }[];
}

const navLinks = [
  {
    name: "projects",
    link: "/projects/",
  },
  {
    name: "industries",
    link: "/industries",
    sublinks: [
      {
        name: "FinServ",
        link: "/industries/finserve",
      },
      {
        name: "A.I",
        link: "/industries/ai",
      },
      {
        name: "SaaS",
        link: "/industries/saas",
      },
      {
        name: "Education",
        link: "/industries/education",
      },
      {
        name: "Manufacturing",
        link: "/industries/manufacturing",
      }
    ]
  },
  {
    name: "solutions",
    link: "/services/",
  },
  {
    name: "about",
    link: "/aboutus/",
  },
  {
    name: "let's talk",
    link: "/contactus/",
  },
];

const Header = ({ sections }: HeaderProps) => {
  const [toggleHamburg, setToggleHamburg] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const navigate = (url: string) => router.push(url);
  const [isPurple, setIsPurple] = useState(isHomepage);
  const [shrunk, setShrunk] = useState(false);
  const lastcalled = useRef(0);
  const mm = gsap.matchMedia();
  const lenis = getLenis();

  const [openLinks, setOpenLinks] = useState<number[]>([]);

  // Desktop Header animation
  useEffect(() => {
    mm.add(
      {
        isMobile: "(min-width: 360px) and (max-width: 767px)",
        isTablet: "(min-width: 768px) and (max-width: 1279px)",
        isDesktop: "(min-width: 1280px)",
      },
      (context) => {
        const conditions = context.conditions || {};
        const isMobile = conditions.isMobile ?? false;
        const isTablet = conditions.isTablet ?? false;
        const isDesktop = conditions.isDesktop ?? false;

        gsap.set(".desktop-header", {
          y: isMobile ? "24px" : "37.5px",
          duration: 0,
        });
      }
    );

    // header shrink animation
    if (isHomepage) {
      const scrollTrigger = {
        trigger: ".hero-section",
        start: "bottom 20%",
        toggleActions: "play none none reverse",
        onEnter: () => setShrunk(true),
        onLeaveBack: () => setShrunk(false),
      };

      gsap.to(".desktop-header", {
        width: "770px",
        scrollTrigger,
      });

      gsap.to(".header-background", {
        opacity: 1,
        scrollTrigger,
      });
    } else {
      const scrollTrigger = {
        trigger: ".hero-section",
        start: "bottom top",
        toggleActions: "play none none reverse",
        onEnter: () => setShrunk(true),
        onLeaveBack: () => setShrunk(false),
      };

      gsap.to(".desktop-header", {
        width: "770px",
        scrollTrigger,
      });
    }
  }, []);

  // Hamberg menu
  useEffect(() => {
    if (toggleHamburg) {
      lenis?.stop();
    } else {
      lenis?.start();
    }
  }, [toggleHamburg]);

  //header new animation based on scroll
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let scrollTimeout: NodeJS.Timeout | null = null;
    const header = document.querySelector(".desktop-header");

    // Function to hide header on scroll down
    function hideHeaderOnScrollDown() {
      gsap.to(header, { y: "-180px", duration: 0.5 });
    }

    // Function to show header on scroll up
    function showHeaderOnScrollUp() {
      gsap.to(header, { y: "37.5px", duration: 0.5 });
    }

    function handleScrollStop() {
      if (scrollTimeout) clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        showHeaderOnScrollUp();
      }, 300);
    }

    // Function to handle scroll
    function onScroll() {
      const currentTime = Date.now();
      if (currentTime - lastcalled.current > 50) {
        lastcalled.current = currentTime;
        lastScrollY = window.scrollY;
        return;
      }
      window.requestAnimationFrame(() => {
        if (window.scrollY > lastScrollY) {
          // Scrolling down
          hideHeaderOnScrollDown();
          handleScrollStop();
        } else {
          // Scrolling up
          showHeaderOnScrollUp();
        }
        lastScrollY = window.scrollY;
      });
    }

    // Add the scroll event listener
    window.addEventListener("scroll", onScroll);

    //header color change on hero screen leaving view
    if (isHomepage) {
      gsap.to(".intro-section", {
        scrollTrigger: {
          trigger: ".hero-section",
          start: "bottom 5%",
          onEnter: () => setIsPurple(false),
          onLeaveBack: () => setIsPurple(true),
        },
      });

      const concept = document.querySelector(
        ".concept-section"
      ) as HTMLDivElement;
      const end = concept ? (concept.clientHeight ?? 1596) - 240 : 1596 - 240;

      mm.add(
        {
          isMobile: "(min-width: 360px) and (max-width: 767px)",
          isTablet: "(min-width: 768px) and (max-width: 1279px)",
          isDesktop: "(min-width: 1280px)",
        },
        (context) => {
          const conditions = context.conditions || {};
          const isMobile = conditions.isMobile ?? false;
          const isTablet = conditions.isTablet ?? false;
          const isDesktop = conditions.isDesktop ?? false;

          // header color change on entering concept section
          // gsap.to(".concept-section", {
          //   scrollTrigger: {
          //     trigger: ".hc-content",
          //     start: isMobile ? "bottom -6440px" : "bottom -4980px",
          //     end: `+=${end}`,
          //     // markers: true,
          //     onEnter: () => setIsPurple(true),
          //     onLeave: () => setIsPurple(false),
          //     onEnterBack: () => setIsPurple(true),
          //     onLeaveBack: () => setIsPurple(false),
          //   },
          // });

          gsap.to(".concept-section", {
            scrollTrigger: {
              trigger: ".concept-section",
              start: "top 50%",
              end: "bottom 150px",
              // markers: true,
              onEnter: () => setIsPurple(true),
              onLeave: () => setIsPurple(false),
              onEnterBack: () => setIsPurple(true),
              onLeaveBack: () => setIsPurple(false),
            },
          });
        }
      );
    }
  }, []);

  const toggleExpandLinks = (idx: number) => {
    if (openLinks.includes(idx)) {
      setOpenLinks(openLinks.filter((i) => i !== idx))
    } else {
      setOpenLinks([...openLinks, idx])
    }
  }
  return (
    <>
      {/* mobile header */}
      <header
        className={`mobile-header lg:hidden w-full h-16 fixed top-0 left-1/2 -translate-x-1/2 flex justify-between items-center px-3 sm:px-6 z-[998] backdrop-blur-lg ${pathname !== "/" && "bg-gradient-to-r from-[#4536624D] via-[#F4EEFF4D] to-[#4536624D]"}`}
      >
        {/* Logo */}
        <Link href="/" className="flex items-center cursor-pointer">
          <StikkmanLogo isPurple={isPurple} />
          <span
            onClick={() => navigate("/")}
            className={`header-stikkman-text h-fit cursor-pointer flex pt-1 text-[23px] font-cabinet-bold  duration-300 ${!isPurple ? "text-[#F2F2F2]" : "text-[rgb(57,43,85)]"
              } `}
          >
            Stikkman UX
          </span>
        </Link>

        {/* Hamburg menu */}
        <svg
          onClick={() => setToggleHamburg(true)}
          className={`hamburger-icon transition-all duration-300  ${isPurple ? "fill-[rgb(57,43,85)]" : "fill-[#f2f2f2]"
            }`}
          width="22"
          height="16"
          viewBox="0 0 22 16"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g id="Group 532">
            <rect id="Rectangle 1305" width="22" height="2.5" rx="1.25" />
            <rect
              id="Rectangle 1306"
              y="6.7002"
              width="22"
              height="2.5"
              rx="1.25"
            />
            <rect
              id="Rectangle 1307"
              y="13.5"
              width="22"
              height="2.5"
              rx="1.25"
            />
          </g>
        </svg>
      </header>
      <div
        className={`fixed right-0 top-0 transform duration-500 transition-all overflow-hidden ${isPurple ? "bg-[rgb(54,35,82)]" : "bg-[#f2f2f2]"} z-[9998] ${toggleHamburg ? "w-dvw h-dvh rounded-none" : "w-0 h-0 rounded-bl-full"
          } `}
      >
        <div
          className={`absolute top-0 left-0 w-dvw h-dvh flex flex-col gap-7 px-10 py-14 ${!isPurple ? "text-[rgb(57,43,85)]" : "text-[#f2f2f2]"}`}
        >
          <button
            onClick={() => setToggleHamburg(false)}
            className="absolute top-8 right-8"
          >
            <svg
              className={`${!isPurple ? "fill-[rgb(54,35,82)]" : "fill-[#f2f2f2]"}`}
              width="17"
              height="18"
              viewBox="0 0 17 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <g id="Group 532">
                <rect
                  id="Rectangle 1305"
                  x="2.181"
                  y="0.93277"
                  width="20.1564"
                  height="2.2905"
                  rx="1.14525"
                  transform="rotate(45 2.181 0.93277)"
                />
                <rect
                  id="Rectangle 1306"
                  x="0.561646"
                  y="15.4547"
                  width="20.1564"
                  height="2.2905"
                  rx="1.14525"
                  transform="rotate(-45 0.561646 15.4547)"
                />
                <rect
                  id="Rectangle 1307"
                  x="0.561646"
                  y="15.2671"
                  width="20.1564"
                  height="2.2905"
                  rx="1.14525"
                  transform="rotate(-45 0.561646 15.2671)"
                />
              </g>
            </svg>
          </button>

          <Link href="/" className="w-full flex gap-1 items-center">
            <svg
              className={`stikkman-logo w-12 h-12 object-cover cursor-pointer ${!isPurple ? " fill-[rgb(57,43,85)]" : "fill-[#f2f2f2]"} transition-all duration-500`}
              width="23"
              height="26"
              viewBox="0 0 23 26"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M10.723 9.31426C10.9952 8.89443 11.6097 8.89443 11.8819 9.31426L21.8563 24.6965C22.1542 25.1559 21.8245 25.7628 21.2769 25.7628H17.4825C17.2486 25.7628 17.0306 25.6444 16.9033 25.4482L11.8817 17.713C11.6094 17.2936 10.9955 17.2936 10.7232 17.713L5.70162 25.4482C5.57426 25.6444 5.35626 25.7628 5.12237 25.7628H1.32805C0.780441 25.7628 0.450663 25.1559 0.748602 24.6965L10.723 9.31426Z" />
              <path d="M1.03776 0.650543C0.439144 0.650857 -0.0512974 1.13754 0.00660585 1.73335C0.257835 4.31842 1.39848 6.74972 3.25171 8.60102C5.36172 10.7088 8.22263 11.8921 11.2051 11.8905C14.1875 11.889 17.0472 10.7027 19.155 8.59268C21.0063 6.73945 22.1444 4.30695 22.3929 1.72161C22.4502 1.12575 21.9592 0.639579 21.3606 0.639893L19.2929 0.640976C18.6943 0.64129 18.2178 1.12969 18.1259 1.72121C17.8993 3.18063 17.2153 4.54138 16.1585 5.59931C14.8446 6.91459 13.062 7.65406 11.2029 7.65503C9.34374 7.656 7.56038 6.91841 6.24509 5.6045C5.18717 4.54768 4.50177 3.18765 4.27354 1.72847C4.18104 1.13705 3.7041 0.649145 3.10548 0.649459L1.03776 0.650543Z" />
              <path d="M7.82277 1.17432C7.52347 1.17367 7.27651 1.4169 7.31647 1.71353C7.4319 2.57051 7.8242 3.37214 8.44123 3.99186C9.18651 4.74038 10.1986 5.16218 11.2549 5.16447C12.3112 5.16676 13.3251 4.74935 14.0736 4.00407C14.6933 3.38704 15.0891 2.58711 15.2082 1.73064C15.2495 1.43419 15.0036 1.18989 14.7043 1.18924L7.82277 1.17432Z" />
            </svg>
            <h2 className="stikkman-logo-text w-fit text-4xl leading-4 font-cabinet-bold select-none duration-500 mt-1">
              Stikkman UX
            </h2>
          </Link>

          <nav className="mobile-nav-menu grid gap-3">
            {navLinks.map((ele, idx) => {
              const isActive = pathname === ele.link;

              return (
                <div
                  key={ele.name}
                  
                  className={`group lowercase text-xl transition-colors duration-300 ${isActive ? "font-extrabold " : "font-cabinet-medium"
                    }`}
                  onClick={(e) => {
                    if (ele.sublinks) {
                      e.preventDefault();
                      toggleExpandLinks(idx);
                    }
                  }}
                >
                  <div className="w-full flex gap-4 items-center">
                    <Link href={ele.link}>{ele.name}</Link>
                    {
                      ele.sublinks &&
                      (<div className={` ${openLinks.includes(idx) && "rotate-180"}  transition-all duration-200`}>
                        <IconArrow />
                      </div>)
                    }
                  </div>
                  {
                    ele.sublinks &&
                    (
                      <div className={`flex flex-col text-base rounded-b-md min-w-[130px] overflow-hidden z-[-11] transition-all duration-500 ease-in ${openLinks.includes(idx) ? "h-fit" : "h-0"}`}>
                        {
                          ele.sublinks.map((sub, i) => (
                            <a href={sub.link} key={i} className="p-2 hover:font-[CabinetGrotesk-Extrabold]">{sub.name}</a>
                          ))
                        }
                      </div>
                    )
                  }
                </div>
              );
            })}
          </nav>

          <div className="w-full flex flex-col gap-4 text-xl font-cabinet-medium">
            <span className="font-cabinet-bold">get in touch</span>
            <div className="flex flex-col gap-1">
              <a href="tel:+919655907189" className="flex items-center gap-2">
                <svg
                  className={`shrink-0 ${!isPurple ? "fill-[rgb(57,43,85)]" : "fill-[#f2f2f2]"}`}
                  width="20"
                  height="20"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="call">
                    <mask
                      id="mask0_3681_1294"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="16"
                      height="16"
                      style={{ maskType: "alpha" }}
                    >
                      <rect
                        id="Bounding box"
                        width="16"
                        height="16"
                        fill="#D9D9D9"
                      ></rect>
                    </mask>
                    <g mask="url(#mask0_3681_1294)">
                      <path
                        id="call_2"
                        d="M13.3 14C11.9111 14 10.5389 13.6972 9.18333 13.0917C7.82778 12.4861 6.59444 11.6278 5.48333 10.5167C4.37222 9.40556 3.51389 8.17222 2.90833 6.81667C2.30278 5.46111 2 4.08889 2 2.7C2 2.5 2.06667 2.33333 2.2 2.2C2.33333 2.06667 2.5 2 2.7 2H5.4C5.55556 2 5.69444 2.05278 5.81667 2.15833C5.93889 2.26389 6.01111 2.38889 6.03333 2.53333L6.46667 4.86667C6.48889 5.04444 6.48333 5.19444 6.45 5.31667C6.41667 5.43889 6.35556 5.54444 6.26667 5.63333L4.65 7.26667C4.87222 7.67778 5.13611 8.075 5.44167 8.45833C5.74722 8.84167 6.08333 9.21111 6.45 9.56667C6.79444 9.91111 7.15556 10.2306 7.53333 10.525C7.91111 10.8194 8.31111 11.0889 8.73333 11.3333L10.3 9.76667C10.4 9.66667 10.5306 9.59167 10.6917 9.54167C10.8528 9.49167 11.0111 9.47778 11.1667 9.5L13.4667 9.96667C13.6222 10.0111 13.75 10.0917 13.85 10.2083C13.95 10.325 14 10.4556 14 10.6V13.3C14 13.5 13.9333 13.6667 13.8 13.8C13.6667 13.9333 13.5 14 13.3 14Z"
                      ></path>
                    </g>
                  </g>
                </svg>
                <span>+91 9655907189</span>
              </a>
              <a
                href="mailto:sayhello@stikkmanux.com"
                className="flex items-center gap-2"
              >
                <svg
                  className={`shrink-0 ${!isPurple ? "fill-[rgb(57,43,85)]" : "fill-[#f2f2f2]"}`}
                  width="20"
                  height="20"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="mail">
                    <mask
                      id="mask0_3681_1307"
                      maskUnits="userSpaceOnUse"
                      x="0"
                      y="0"
                      width="16"
                      height="16"
                      style={{ maskType: "alpha" }}
                    >
                      <rect
                        id="Bounding box"
                        width="16"
                        height="16"
                        fill="#D9D9D9"
                      ></rect>
                    </mask>
                    <g mask="url(#mask0_3681_1307)">
                      <path
                        id="mail_2"
                        d="M2.66634 13.3332C2.29967 13.3332 1.98579 13.2026 1.72467 12.9415C1.46356 12.6804 1.33301 12.3665 1.33301 11.9998V3.99984C1.33301 3.63317 1.46356 3.31928 1.72467 3.05817C1.98579 2.79706 2.29967 2.6665 2.66634 2.6665H13.333C13.6997 2.6665 14.0136 2.79706 14.2747 3.05817C14.5358 3.31928 14.6663 3.63317 14.6663 3.99984V11.9998C14.6663 12.3665 14.5358 12.6804 14.2747 12.9415C14.0136 13.2026 13.6997 13.3332 13.333 13.3332H2.66634ZM7.99967 8.6665L13.333 5.33317V3.99984L7.99967 7.33317L2.66634 3.99984V5.33317L7.99967 8.6665Z"
                      ></path>
                    </g>
                  </g>
                </svg>
                <span>sayhello@stikkmanux.com</span>
              </a>
            </div>
          </div>

          <div className="w-full flex flex-col gap-4 text-xl font-cabinet-medium">
            <span className=" font-cabinet-bold">get directions</span>
            <div className="flex items-center gap-2">
              <svg
                className={`shrink-0 ${!isPurple ? "fill-[rgb(57,43,85)]" : "fill-[#f2f2f2]"}`}
                width="20"
                height="20"
                viewBox="0 0 14 15"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  id="directions"
                  d="M4 9.50016H5.33333V7.50016H7.66667V9.16683L10 6.8335L7.66667 4.50016V6.16683H4.66667C4.47778 6.16683 4.31944 6.23072 4.19167 6.3585C4.06389 6.48627 4 6.64461 4 6.8335V9.50016ZM6.66667 14.1668C6.5 14.1668 6.33611 14.1335 6.175 14.0668C6.01389 14.0002 5.86667 13.9002 5.73333 13.7668L0.4 8.4335C0.266667 8.30016 0.166667 8.15294 0.1 7.99183C0.0333333 7.83072 0 7.66683 0 7.50016C0 7.3335 0.0333333 7.16961 0.1 7.0085C0.166667 6.84738 0.266667 6.70016 0.4 6.56683L5.73333 1.2335C5.86667 1.10016 6.01389 1.00016 6.175 0.933496C6.33611 0.866829 6.5 0.833496 6.66667 0.833496C6.83333 0.833496 6.99722 0.866829 7.15833 0.933496C7.31944 1.00016 7.46667 1.10016 7.6 1.2335L12.9333 6.56683C13.0667 6.70016 13.1667 6.84738 13.2333 7.0085C13.3 7.16961 13.3333 7.3335 13.3333 7.50016C13.3333 7.66683 13.3 7.83072 13.2333 7.99183C13.1667 8.15294 13.0667 8.30016 12.9333 8.4335L7.6 13.7668C7.46667 13.9002 7.31944 14.0002 7.15833 14.0668C6.99722 14.1335 6.83333 14.1668 6.66667 14.1668Z"
                ></path>
              </svg>
              <address className=" font-cabinet-medium not-italic">
                8th floor, Regus - The Estate, Bengaluru, India.
              </address>
            </div>
          </div>

          {/* Social Links */}
          <section className="absolute left-7 right-7 bottom-8 flex justify-between ">
            <Image
              priority
              fetchPriority="high"
              loading="eager"
              src={instaLogo}
              alt="Instagram"
              className="h-5 object-cover"
            />
            <Image
              priority
              fetchPriority="high"
              loading="eager"
              src={linkedInLogo}
              alt="LinkedIn"
              className="h-5 object-cover"
            />
            <Image
              priority
              fetchPriority="high"
              loading="eager"
              src={looperLogo}
              alt="Looper Logo"
              className="h-5 object-cover"
            />
            <Image
              priority
              fetchPriority="high"
              loading="eager"
              src={behanceLogo}
              alt="behance logo"
              className="h-5 object-cover"
            />
            <Image
              priority
              fetchPriority="high"
              loading="eager"
              src={xLogo}
              alt="x logo"
              className="h-5 object-cover"
            />
          </section>
        </div>
      </div>

      {/* desktop header */}
      <header className="desktop-header ease-linear hidden lg:flex w-[calc(100%-80px)] max-w-[1260px] h-[46px] fixed z-[998] left-1/2 -translate-x-1/2 rounded-xl items-center justify-between xl:w-[calc(100%-10px)] ps-4 pe-2.5 py-6">
        {/* Header Gradient */}
        <div
          className={`absolute -z-10 header-background ${isHomepage && "opacity-0"} w-full inset-0 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-[#4536624D] via-[#F4EEFF4D] to-[#4536624D] flex justify-center items-center overflow-hidden backdrop-blur-lg`}
        ></div>

        {/* Icon */}
        <Link href="/" className="flex gap-1 items-center cursor-pointer">
          <StikkmanLogo isPurple={isPurple} />

          <h2
            className={`stikkman-logo-text w-fit text-[23px] leading-4 font-cabinet-bold ${isPurple ? "text-[rgb(57,43,85)]" : "text-[#f2f2f2]"
              } select-none duration-500 mt-1`}
          >
            Stikkman UX
          </h2>
        </Link>

        {/* Links */}
        <section className="hidden lg:flex justify-center items-center text-xs lg:text-sm">
          {navLinks.map((ele) => {
            const isActive = pathname === ele.link;

            if (ele.name === "let's talk") {
              return (
                <Link
                  key={ele.name}
                  href={ele.link}
                  className={`relative ${shrunk ? "w-24" : "w-32"
                    } flex justify-center origin-right z-10 transition-all duration-500`}
                >
                  {/* Background color */}
                  <div
                    className={`test-element ${styles["test-button"]} w-full h-9 flex justify-center items-center z-10`}
                  >
                    <div className="w-[95%] h-5/6 bg-[#251b3a] rounded-[20px]"></div>
                  </div>
                  <span
                    className={`font-cabinet-normal nav-talk-text flex flex-col justify-center items-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-[#F2F2F2] text-center whitespace-nowrap lowercase text-base leading-[18px] z-20 transition-all duration-300 ${isActive ? "font-extrabold " : "font-cabinet-medium "} `}
                  >
                    {ele.name}
                  </span>
                </Link>
              );
            }

            return (
              <div
                
                key={ele.name}
                className={`nav-text flex justify-between group items-center gap-2 relative cursor-pointer lowercase text-base ${isPurple ? "text-[rgb(57,43,85)]" : "text-[#f2f2f2]"
                  } leading-[18px] ${shrunk ? "me-8" : "me-8"
                  } transition-all duration-500 ${isActive ? "font-[CabinetGrotesk-Extrabold]" : "font-[CabinetGrotesk-Medium]"} ${ele.sublinks && "h-[50px]"}`}
              >
                <Link href={ele.link}>{ele.name}</Link>
                {
                  ele.sublinks &&
                  (
                    <>
                      <div className="group-hover:rotate-180 transition-all duration-200">
                        <IconArrow />
                      </div>
                      <div className="hidden group-hover:flex absolute top-12 -left-2 flex-col bg-white/20 backdrop-blur-md rounded-b-md min-w-[130px] overflow-hidden z-[-11] transition-all duration-200">
                        {
                          ele.sublinks.map((sub, i) => (
                            <a href={sub.link} key={i} className="p-2 hover:font-[CabinetGrotesk-Extrabold]">{sub.name}</a>
                          ))
                        }
                      </div>
                    </>
                  )
                }
              </div>
            );
          })}
        </section>
      </header>
    </>
  );
};

export default Header;
