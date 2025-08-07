/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
"use client";

import { Press_Start_2P } from "next/font/google";
import { IBM_Plex_Mono } from "next/font/google";
import { useAppKitAccount } from "@reown/appkit/react";
import { useTheme } from "next-themes";
import { getEnsName } from "wagmi/actions";
import { useState, useEffect, useRef, useCallback } from "react";
import { config } from "@/config";
import { useWriteContract } from "wagmi";
import { contract_address, contract_abi } from "@/contract";
import {
  useLastMessages,
  useLastMessagesTime,
  useTotalMessages,
} from "@/app/fetch";
import { ClipLoader } from "react-spinners";
import { useInView } from "react-intersection-observer";
import toast from "react-hot-toast";
import { resolveENSOrShorten } from "@/app/fetch";

const pressStart2P = Press_Start_2P({ weight: "400", subsets: ["latin"] });
const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  variable: "--font-ibm-mono",
});

type Message = {
  id: string;
  address: string;
  name: string;
  date: string;
  message: string;
  count: string;
};

const Board = () => {
  const [showModal, setShowModal] = useState(false);
  const [ensName, setEnsName] = useState<string | null>(null);
  const [msgText, setMsgText] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const { ref, inView } = useInView();

  const { address, isConnected } = useAppKitAccount();
  const { theme } = useTheme();

  const { writeContractAsync, isPending } = useWriteContract();

  const { data: LastMessageTime } = useLastMessagesTime(address || "");

  const {
    data: messagesData,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useLastMessages(2); // PAGE_SIZE = 2

  // Combine all pages of messages and filter out invalid ones
  const validMessages = (messagesData?.pages.flat() || []).filter((msg) => {
    const messageId = Number(msg?.id || 0);
    return messageId > 0; // Only include messages with ID > 0 (excludes 0000)
  });

  // Load more messages when scroll reaches the bottom
  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView, hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Fetch ENS name for connected wallet
  useEffect(() => {
    const fetchEns = async () => {
      if (address && isConnected) {
        const name = await resolveENSOrShorten(address);
        console.log("ENS Name:", name);
        setEnsName(name);
      }
    };
    fetchEns();
  }, [address, isConnected]);

  const isDark = theme === "dark";

  const handleSubmit = async () => {
    if (!msgText.trim()) return;
    if (!address) {
      toast.error("Please connect your wallet to submit a message.");
      return;
    }

    if (msgText.length > 140) {
      toast.error("Message cannot exceed 140 characters.");
      return;
    }

    // check time limit has passed - testing 2 min
    if (LastMessageTime && Date.now() - LastMessageTime * 1000 < 86400 * 1000) {
      toast.error("You can only submit a message every 24 hours.");
      return;
    }

    try {
      await writeContractAsync({
        address: contract_address,
        abi: contract_abi,
        functionName: "write",
        args: [msgText],
        value: BigInt("250000000000000"), // 0.00025 ETH
      });

      toast.success("Message submitted successfully!");
      setShowModal(false);
      setMsgText("");
    } catch (error: any) {
      // Show the actual error message from the smart contract or RPC
      const errMsg =
        error?.shortMessage ||
        error?.message ||
        "Transaction failed. Please try again.";
      toast.error(errMsg);
    }
  };

  const wallBg = isDark
    ? "bg-gray-800 text-white border-gray-400"
    : "bg-[#f4f4f4] text-black border-black";
  const modalBg = isDark ? "bg-gray-900 text-white" : "bg-white text-black";

  return (
    <>
      <div className="flex flex-col items-center mt-8">
        {isPending && (
          <ClipLoader
            loading={isPending}
            color="#ffffff"
            size={50}
            data-testid="loader"
          />
        )}

        {!isPending && (
          <button
            className={`${pressStart2P.className} w-[60%] text-[10.5px] md:w-md md:text-xl font-bold mb-4 bg-[#ff01e6] px-2 py-2 md:px-4 md:py-4 text-white hover:bg-[#ff01e6]/90 transition-colors cursor-pointer`}
            onClick={() => setShowModal(true)}
          >
            Write on the wall Forever onchain <br />
            <span
              className={`${ibmPlexMono.className} text-[9px] md:text-[13px]`}
            >
              *platform fee applies
            </span>
          </button>
        )}

        <div
          ref={containerRef}
          className={`${ibmPlexMono.className} ${wallBg} min-h-80 max-h-[100px] md:max-h-[300px] overflow-y-auto border-2 border-dashed p-4 w-full transition-colors duration-300
    scrollbar-thin scrollbar-thumb-gray-400 scrollbar-track-gray-200 dark:scrollbar-thumb-gray-600 dark:scrollbar-track-gray-800`}
        >
          {isLoading ? (
            <div className="text-center py-4">
              <ClipLoader size={24} color={isDark ? "#ffffff" : "#000000"} />
            </div>
          ) : validMessages.length > 0 ? (
            <div>
              {validMessages.map((msg) => (
                <div key={msg.id} className="mb-4 last:mb-0">
                  <div className="flex justify-between items-baseline">
                    <span className="text-md">
                      # {msg.id.toString().padStart(4, "0")}
                    </span>
                  </div>
                  <div className="flex justify-start items-center text-md md:text-xl">
                    <div className="font-bold flex items-center gap-1">
                      {msg.name}
                      {parseInt(msg.count) >= 12 && (
                        <span className="text-yellow-400 text-lg">🏅</span>
                      )}
                    </div>
                    <span className="mx-2">|</span>
                    <div className="flex flex-row text-[10px] md:text-lg gap-1">
                      <span>{msg.date.split(",")[0]}</span>
                      <br />
                      <span>{msg.date.split(",")[1]}</span>
                    </div>
                  </div>
                  <div className="mt-1 text-md md:text-xl">{msg.message}</div>
                </div>
              ))}

              {/* Loading indicator and trigger element */}
              <div ref={ref}>
                {inView && isFetchingNextPage && (
                  <div className="text-center py-4">
                    <ClipLoader
                      size={24}
                      color={isDark ? "#ffffff" : "#000000"}
                    />
                  </div>
                )}
                {!hasNextPage && (
                  <div className="text-center text-gray-500 py-4">
                    {validMessages.length === 0
                      ? "No messages found"
                      : `Showing all ${validMessages.length} messages`}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="text-center text-gray-500 py-4">
              No messages yet. Be the first to write!
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div
          className={`${ibmPlexMono.className} fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50`}
        >
          <div
            className={`p-6 rounded-lg w-[90%] max-w-md shadow-lg space-y-4 ${modalBg}`}
          >
            <h2 className="text-2xl font-bold text-center">
              Write Your Message
            </h2>
            <input
              type="text"
              placeholder="ENS Name or Address"
              defaultValue={ensName ? ensName : address || ""}
              readOnly
              className="w-full p-2 border rounded bg-transparent mb-4"
            />
            <textarea
              rows={4}
              placeholder="Your Message"
              value={msgText}
              onChange={(e) => {
                setMsgText(e.target.value);
              }}
              className="w-full p-2 border rounded bg-transparent"
            ></textarea>
            {/* show character count */}
            <div className="text-right text-sm text-gray-500">
              {msgText.length}/140 characters
            </div>
            <div className="flex justify-between">
              <button
                onClick={handleSubmit}
                className="bg-[#ff01e6] text-white px-4 py-2 rounded hover:bg-[#ff01e6]/90 cursor-pointer"
              >
                Submit
              </button>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-white cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Board;
