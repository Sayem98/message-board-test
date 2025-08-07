import { cookieStorage, createStorage } from "@wagmi/core";
import { WagmiAdapter } from "@reown/appkit-adapter-wagmi";
import { base, holesky } from "@reown/appkit/networks";

// Get projectId from https://dashboard.reown.com
export const projectId = "b80037c4e8ffd3c82068aef7253dbab0";

if (!projectId) {
  throw new Error("Project ID is not defined");
}

export const networks = [base, holesky];

//Set up the Wagmi Adapter (Config)
export const wagmiAdapter = new WagmiAdapter({
  storage: createStorage({
    storage: cookieStorage,
  }),
  ssr: true,
  projectId,
  networks,
});

export const config = wagmiAdapter.wagmiConfig;
