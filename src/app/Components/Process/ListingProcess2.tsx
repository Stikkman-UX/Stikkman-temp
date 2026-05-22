"use client"
import Image from "next/image";
import dotted from "./Line 60.svg";
import { useState, useEffect, useRef } from "react";
import styles from "./Process.module.css";

interface Data {
    icon: string;
    title: string;
    description: string;
}

interface ListingProcessProps {
    data: Data[];
}

const ListingProcess2 = ({ data }: ListingProcessProps) => {
    const [visibleCards, setVisibleCards] = useState<number[]>([]);
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        data.forEach((_, index) => {
                            setTimeout(() => {
                                setVisibleCards(prev => [...prev, index]);
                            }, index * 400); //delay
                        });
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.5 } // Trigger when 20% of section is visible
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => observer.disconnect();
    }, [data]);

    return (
        <div 
            ref={sectionRef}
            className="flex relative flex-col gap-[70px] xl:flex-row xl:gap-0 xl:justify-between xl:items-start transition-all duration-500"
        >
            {data.map((ele, i) => {
                const lastIndex = i === data.length - 1;
                const isVisible = visibleCards.includes(i);
                
                return (
                    <div 
                        key={i} 
                        className={`flex gap-3.5 items-start pb-8 pr-6 w-[335px] xl:gap-3 xl:w-[285px] xl:pr-0 xl:pb-6 transition-all duration-700
                        ${styles.gradient} relative
                        ${isVisible ? 'opacity-100' : 'opacity-0'}
                        `}
                    >
                        <Image
                            priority
                            fetchPriority="high"
                            loading="eager"
                            src={ele.icon}
                            alt="icon"
                            className="w-6 h-6 object-cover"
                            width={25}
                            height={25}
                        />
                        <section className="flex flex-col gap-3 lowercase">
                            <p className="text-lg leading-[22px] font-medium text-[#F2F2F2]">
                                {ele.title}
                            </p>
                            <p className="text-sm leading-[18px] font-normal text-[#b8b6b6]">
                                {ele.description}
                            </p>
                        </section>
                        {/* Dotted Link */}
                        {!lastIndex && (
                            <Image
                                priority
                                fetchPriority="high"
                                loading="eager"
                                src={dotted}
                                alt="Dotted Line"
                                width={2}
                                className={`absolute top-10 left-[12px] h-[127px] md:h-[167px] transition-all duration-500 w-[3px] object-cover xl:rotate-[270deg] xl:origin-top-left xl:top-3.5 xl:left-1/2 -translate-x-1/2`}
                            />
                        )}
                    </div>
                );
            })}
        </div>
    );
}

export default ListingProcess2;