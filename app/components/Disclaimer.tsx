import { Press_Start_2P } from "next/font/google";
import { IBM_Plex_Mono } from "next/font/google";
import { useTheme } from "next-themes";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-mono",
});

function Disclaimer() {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const textColor = isDark ? "text-gray-100" : "text-black";

  return (
    <div
      className={`flex flex-col items-center justify-center px-4 md:px-6 mt-7 text-center ${textColor} transition-colors duration-300`}
    >
      <h2
        className={`${pressStart2P.className} text-md md:text-2xl font-bold mb-4`}
      >
        legal disclaimer
      </h2>
      <p
        className={`${ibmPlexMono.className} mt-3 text-[12px] text-center md:text-lg  md:px-12`}
      >
        Posting a message on this site constitutes a paid onchain interaction
        and does not guarantee any reward, prize, or compensation. Any NFT
        distributions are discretionary and may occur without notice, based on
        subjective criteria including but not limited to timing, engagement, or
        cultural alignment. This site does not offer or facilitate any
        sweepstakes, contest, lottery, gambling, or game of chance. All payments
        are final and represent a fee for publishing a message permanently
        onchain.
      </p>
    </div>
  );
}

export default Disclaimer;
