import { Press_Start_2P } from "next/font/google";
import { useAppKit, useAppKitAccount } from "@reown/appkit/react";
import { useMemo } from "react";
import { useState, useEffect } from "react";
import { resolveENSOrShorten } from "@/app/fetch";

const pressStart2P = Press_Start_2P({
  weight: "400",
  subsets: ["latin"],
});

function ConnectWallet() {
  const [ensName, setEnsName] = useState<string | null>(null);
  const { open } = useAppKit();
  const { address, isConnected, status } = useAppKitAccount();

  const shortAddress = useMemo(() => {
    if (!address) return "";
    return address.slice(0, 6) + "..." + address.slice(-4);
  }, [address]);

  useEffect(() => {
    const fetchEns = async () => {
      if (address && isConnected) {
        const name = await resolveENSOrShorten(address);
        setEnsName(name);
      }
    };

    fetchEns();
  }, [address, isConnected]);
  return (
    <div className="text-center text-black md:mt-[-20px] mb-[15px]">
      {status === "connecting" ? (
        <p className="text-gray-400 text-sm ">Connecting...</p>
      ) : isConnected ? (
        <>
          <p
            className="text-green-400 text-sm  cursor-pointer md:text-xl"
            onClick={() => open({ view: "Account" })}
          >
            Connected:{" "}
            <span className="font-mono">
              {ensName ? ensName : shortAddress}
            </span>
          </p>
        </>
      ) : (
        <button
          className={`${pressStart2P.className} text-[10.5px] md:text-xl font-bold mb-4 bg-[#ff01e6] px-2 py-2 md:px-4 md:py-4 text-white hover:bg-[#ff01e6]/90 transition-colors cursor-pointer`}
          onClick={() => open()}
        >
          CONNECT WALLET
        </button>
      )}
    </div>
  );
}

export default ConnectWallet;
