"use client";

import { cn } from "@/lib/utils";
import Image from "next/image";
import { BackgroundGradientAnimation } from "./GradientBg";
import { GlobeDemo } from "./GridGlobe";
import { useState } from "react";
import animationData from "@/data/confetti.json";
import Lottie from "lottie-react";
import MagicButton from "./MagicButton";
import { IoCopyOutline } from "react-icons/io5";

export const BentoGrid = ({
  className,
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        "grid grid-cols-1 md:grid-cols-6 lg:grid-cols-5 md:grid-row-7 gap-4 lg:gap-8 mx-auto",
        className,
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  className,
  title,
  description,
  id,
  img,
  imgClassName,
  titleClassName,
  spareImg,
}: {
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  id?: number;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
}) => {
    const [copied, setCopied] = useState(false);
    const [copyFailed, setCopyFailed] = useState(false);
    const [copyCount, setCopyCount] = useState(0);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText("yonatan.daniel54@gmail.com");
            setCopied(true);
            setCopyFailed(false);
            setCopyCount((count) => count + 1);
        } catch (error) {
            console.error("Could not copy email address to clipboard.", error);
            setCopied(false);
            setCopyFailed(true);
        }
    }
  return (
    <div
      className={cn(
        "group/bento shadow-input row-span-1 flex flex-col justify-between space-y-4 relative overflow-hidden rounded-3xl bg-white text-white transition duration-200 hover:shadow-xl dark:shadow-none border border-white/[0.1]]",
        className,
      )}
      style={{
        background: "linear-gradient(135deg, #a2c4f8 0%, #89e0cf 100%)",
      }}
      
    >
        <div className={`${id === 6 && 'flex justify-center'} h-full`}>
            <div className="w-full h-full absolute">
                {img && (
                    <Image
                    src={img}
                    alt=""
                    width={800}
                    height={800}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={cn("h-auto w-auto object-cover object-center", imgClassName)}
                    />
                )}
            </div>
            <div className={`absolute right-0 -bottom-5 ${id === 5 && 'w-full opacity-80'}`}>
                {spareImg && (
                    <Image
                    src={spareImg}
                    alt=""
                    width={500}
                    height={500}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-full w-full object-cover object-center"
                    />
                )}
            </div>
            {id === 6 && (
                <BackgroundGradientAnimation>
                    <div
                    className="absolute z-50 flex items-center justify-center text-white font-bold"
                    />
                </BackgroundGradientAnimation>
            )}
            <div className={cn(
                titleClassName, 'group-hover/bento:translate-x-2 transition duration-200 relative md:h-full min-h-40 flex flex-col px-5 p-5 lg:p-10'
            )}>
                <div className="font-sans text-sm font-extralight text-white md:text-xs lg:text-base z-10">
                    {description}
                </div>
                <div className="font-sans font-bold text-lg lg:text-3xl max-w-96 z-10">
          {title}
        </div>
            {id === 2 && <GlobeDemo/>}
            {id === 3 && (
                <div className="flex gap-1 lg:gap-5 w-fit absolute top-0 -right-3 lg:-right-2 lg:h-[600px]">
                   <div className="flex flex-col gap-3 lg:gap-6">
                    {['MERN', 'Next.js', 'Typescript'].map((item) => (
                        <span key={item} className="py-2  lg:px-3 px-3 text-xs lg:text-base opacity-50 lg:opacity-100 rounded-lg text-center bg-[#10132E]">
                            {item}
                        </span>
                    ))}
                    <span className="py-4 px-3 rounded-lg text-center bg-[#10132e]"/>
                   </div>
                   <div className="flex flex-col gap-3 lg:gap-6">
                   <span className="py-4 px-3 rounded-lg text-center bg-[#10132e]"/>
                    {['Laravel', 'MySQL', 'C#'].map((item) => (
                        <span key={item} className="py-2  lg:px-3 px-3 text-xs lg:text-base opacity-50 lg:opacity-100 rounded-lg text-center bg-[#10132E]">
                            {item}
                        </span>
                    ))}
                   </div>
                </div>
            )}

            {id === 6 && (
                <div className="mt-5 relative">
                    <MagicButton
        title={copyFailed ? "Copy failed" : copied ? "Email copied" : "Copy my email"}
        icon={<IoCopyOutline/>}
        position="left"
        otherClasses="!bg=[#161a31]"
        handleClick={handleCopy}
        />
                    {copyFailed && (
                        <p role="status" className="mt-2 text-sm text-white">
                            Clipboard access failed. Try copying from a secure (HTTPS) page.
                        </p>
                    )}
                </div>
            )}
        </div>
    </div>
    {id === 6 && copyCount > 0 && (
        <Lottie
            key={copyCount}
            animationData={animationData}
            loop={false}
            autoplay
            className="pointer-events-none absolute inset-0 z-20"
            style={{ width: "100%", height: "100%" }}
        />
    )}
</div>

  );
};
