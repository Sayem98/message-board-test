import { IBM_Plex_Mono } from "next/font/google";
import { useTheme } from "next-themes";

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-mono",
});

function Footer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const textColor = isDark ? "text-gray-100" : "text-black";

  return (
    <div
      className={`${ibmPlexMono.className} text-[10px] md:text-[16px] mt-2 w-full flex flex-col items-center justify-center p-6 ${textColor} transition-colors duration-300 text-center`}
    >
      <p>
        Fan page project by{" "}
        <a
          href="https://x.com/_notjp"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#ff01e6] px-1 py-[1px] text-white transition-colors"
        >
          notjp.eth
        </a>
      </p>
      <p className="font-bold ">Not a derivative. Not a trend. Just culture.</p>
      <p>Contract: 0x84D429d928BBAe8a200228552b220E6299021A19</p>
    </div>
  );
}

export default Footer;
