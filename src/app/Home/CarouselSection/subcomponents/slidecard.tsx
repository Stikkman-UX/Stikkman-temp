import Link from "next/link";
// import { useRouter } from "next/navigation";
import React from "react";

interface SlideCard {
    id: string;
    logoSrc: string;
    details: {
        title: string;
        highlight: string;
    };
    images: string[];
    tags?: string[] | Array<string | React.JSX.Element>;
    backgroundColor: string;
    url: string;
}

export const SlideCard = ({ id, logoSrc, details, images, tags, backgroundColor, url }: SlideCard) => {
    // const router = useRouter();

    return (
        <>
            <Link
            href={url}
            className={`${id} shrink-0 ${ id === 'hc-slide-1' ? 'w-auto' : 'w-40' } h-full rounded-xl overflow-hidden cursor-pointer ${backgroundColor}`}>
                <div className={`${ id !== 'hc-slide-1' && 'opacity-0' } min-w-[300px] w-[300px] sm:min-w-[500px] sm:w-[500px] md:min-w-[670px] md:w-[670px] lg:min-w-[1200px] lg:w-full max-w-[1200px] h-full shrink-0 flex flex-col md:flex-row justify-between items-center gap-4 lg:gap-12 pt-10 sm:pt-16 md:pt-0 lg:ps-10 duration-700`}>
                    <div className="space-y-4 md:space-y-6 px-4 sm:px-10">
                        <img
                        className="w-10/12 sm:w-80 object-cover"
                        src={logoSrc}
                        alt="Project"/>
                        <h3 className=" font-cabinet-normal text-xl sm:text-2xl md:text-3xl lg:text-4xl 2xl:text-5xl">
                            { details.title } {" "}
                            <span className="font-cabinet-bold">{details.highlight}</span>
                        </h3>
                        <div className="">
                            {tags && tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {tags.map((tag, index) => (
                                        <span key={index} className="text-xs sm:text-sm md:text-base bg-white px-4 py-1 rounded-full">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="w-full h-full max-h-[340px] md:max-h-none flex flex-col md:flex-row gap-2.5 sm:gap-4 lg:gap-6 lg:translate-x-6">
                        <img
                        src={images[0]}
                        className="md:hidden w-full h-full object-cover"
                        alt="Project"/>
                        <img
                        src={images[1]}
                        className="hidden md:inline w-full h-full object-cover"
                        alt="Project"/>
                    </div>
                </div>
            </Link>
        </>
    )
}