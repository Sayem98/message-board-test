import { IBM_Plex_Mono } from "next/font/google";
import ConnectWallet from "@/app/components/ConnectWallet";
import { useTheme } from "next-themes";

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-mono",
});

const ContactMatter = () => {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const textColor = isDark ? "text-gray-100" : "text-gray-900";

  return (
    <section className=" flex flex-col items-center justify-center">
      <ConnectWallet />
      <p
        className={`${ibmPlexMono.className} px-4 text-[13px]  md:text-lg  md:px-12 text-center ${textColor} transition-colors duration-300`}
      >
        {`PUNKAMIGOS is a 100% pixel-perfect collection of 4,500 digital collectibles built on Base. Launched by `}
        <a
          href="https://x.com/grannyceo"
          target="_blank"
          rel="noopener noreferrer"
          className="  transition-colors bg-[#ff01e6] text-white px-1"
        >
          @grannyCEO
        </a>
        {` on June 6, 2025, it lives between CryptoPunks and Nakamigos. Not in competition, but as its own evolution. No token. No gimmicks. Just timeless art with cultural backbone. Some were free, others minted for a few dollars. The goal isn’t instant hype. It’s lasting presence. PUNKAMIGOS isn’t trying to catch a trend. It’s waiting for real collectors to catch on. One by one, the right wallets will find them. This is a slow burn. And that’s the point.`}
      </p>
    </section>
  );
};

export default ContactMatter;
