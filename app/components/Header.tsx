import { Press_Start_2P } from "next/font/google";
import { ModeToggle } from "@/app/components/ModeToggle";
import { useTheme } from "next-themes";
import Image from "next/image";

// Theme-based images
import XDark from "@/app/assets/x-black.png";
import XLight from "@/app/assets/x-white.png";
import SeaDark from "@/app/assets/opnsea.png";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

const Header = () => {
  const { theme } = useTheme();

  const counter = () => {
    const startDate = new Date("2025-06-06");
    const currentDate = new Date();
    const timeDiff = currentDate.getTime() - startDate.getTime();
    return Math.floor(timeDiff / (1000 * 3600 * 24));
  };

  const isDark = theme === "dark";
  const backgroundColor = isDark ? "bg-black" : "bg-gray-50";
  const textColor = isDark ? "text-gray-100" : "text-gray-900";

  return (
    <div
      className={`flex flex-col items-center justify-between px-4 md:p-8 ${backgroundColor} ${textColor}`}
    >
      {/* Top Row: Counter and Toggle */}
      <div className="flex items-center justify-between w-full max-w-4xl">
        <p
          className={`${pressStart2P.className} text-[7px] md:text-[18px] font-bold`}
        >
          {`Day ${counter()}`}
          <span className=" text-gray-500"> since 2025-06-06</span>
        </p>
        <div className="flex items-center space-x-4">
          <div className="flex space-x-2">
            <Image
              src={isDark ? XLight : XDark}
              alt="X Logo"
              width={25}
              height={25}
              className="rounded-full cursor-pointer"
              onClick={() => window.open("https://x.com/Punkamigos", "_blank")}
            />
            <Image
              src={SeaDark}
              alt="OpenSea Logo"
              width={25}
              height={25}
              className={`rounded-full cursor-pointer ${
                isDark ? "" : "bg-black"
              }`}
              onClick={() =>
                window.open(
                  "https://opensea.io/collection/punkamigos-official",
                  "_blank"
                )
              }
            />
          </div>

          <ModeToggle />
        </div>
      </div>

      {/* Title & Subtitle */}
      <div className="p-6 flex flex-col items-center justify-center text-center">
        <h1
          className={`${pressStart2P.className} text-3xl md:text-6xl font-bold mb-2`}
        >
          PUNKAMIGOS
        </h1>
        <p className="text-sm md:text-2xl">
          Pixel-born. Culture-backed. Built to last.
        </p>
      </div>
    </div>
  );
};

export default Header;
