import {
  useQuery,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";
import { readContract, watchContractEvent } from "@wagmi/core";
import { contract_address, contract_abi } from "@/contract";
import { config } from "@/config";
import { useEffect } from "react";
import { getEnsName } from "@wagmi/core";
import { mainnet } from "@wagmi/core/chains";
import { createConfig, http } from "@wagmi/core";

type MessageData = {
  id: string | number;
  sender: string;
  message: string;
  date: string | number;
  senderCount: string | number;
};

export const config1 = createConfig({
  chains: [mainnet],
  transports: {
    [mainnet.id]: http(
      "https://eth-mainnet.g.alchemy.com/v2/oYg7cbsclPh-hZzm6vYXq"
    ), // Use a reliable mainnet RPC
  },
});

const shortenAddress = (address: string) =>
  `${address.slice(0, 6)}...${address.slice(-4)}`;

export const resolveENSOrShorten = async (address: string) => {
  try {
    const ens = await getEnsName(config1, {
      address: address as `0x${string}`,
      chainId: mainnet.id,
    });

    return ens ?? shortenAddress(address);
  } catch (e) {
    console.error("Error resolving ENS:", e);
    return shortenAddress(address);
  }
};

const useLastMessages = (initialLimit: number = 10) => {
  const queryClient = useQueryClient();

  useEffect(() => {
    const unwatch = watchContractEvent(config, {
      address: contract_address,
      abi: contract_abi,
      eventName: "MessageWritten",
      onLogs: (logs) => {
        console.log("MessageWritten event:", logs);

        // Invalidate the last messages query to refetch data
        queryClient.invalidateQueries({
          queryKey: ["last-messages"],
        });
        // Optionally, you can also invalidate the total messages query
        queryClient.invalidateQueries({
          queryKey: ["total-messages"],
        });

        queryClient.invalidateQueries({
          queryKey: ["last-messages-time"],
        });

        // Optionally, you can refetch the last messages immediately
        queryClient.refetchQueries({
          queryKey: ["last-messages"],
        });
      },
    });

    return () => unwatch();
  }, [queryClient]);

  return useInfiniteQuery({
    queryKey: ["last-messages"],
    queryFn: async ({ pageParam = 0 }) => {
      const data = await readContract(config, {
        address: contract_address,
        abi: contract_abi,
        functionName: "getMessages",
        args: [pageParam, initialLimit],
      });

      return await Promise.all(
        (data as MessageData[]).map(async (m) => ({
          id: m.id.toString(),
          name: await resolveENSOrShorten(m.sender),
          message: m.message,
          date: new Date(Number(m.date) * 1000).toLocaleString(),
          count: m.senderCount.toString(),
        }))
      );
    },
    getNextPageParam: (lastPage, allPages) => {
      // Return the next offset (current offset + number of items fetched)
      return allPages.flat().length;
    },
    initialPageParam: 0,
    refetchInterval: 1000,
  });
};

const useTotalMessages = () => {
  return useQuery({
    queryKey: ["total-messages"],
    queryFn: async () => {
      const total: bigint = (await readContract(config, {
        address: contract_address,
        abi: contract_abi,
        functionName: "totalMessages",
      })) as bigint;

      return Number(total);
    },
    staleTime: 10_000,
    refetchOnWindowFocus: false,
  });
};

const useLastMessagesTime = (address: string) => {
  return useQuery({
    queryKey: ["last-messages-time"],
    queryFn: async () => {
      const total: bigint = (await readContract(config, {
        address: contract_address,
        abi: contract_abi,
        functionName: "lastMessage",
        args: [address],
      })) as bigint;

      return Number(total);
    },
    staleTime: 10_000,
    refetchOnWindowFocus: false,
  });
};

export { useLastMessages, useTotalMessages, useLastMessagesTime };
