import { describe, expect, it } from "vitest";
import { isTronMainnet, TRON_MAINNET_CHAIN_ID } from "@/lib/tron-network";

describe("TRON Mainnet only", () => {
  it("accepts TRON Mainnet", () => {
    expect(isTronMainnet({ networkType: "Mainnet", chainId: TRON_MAINNET_CHAIN_ID })).toBe(true);
  });
  it("rejects test networks such as Nile", () => {
    expect(isTronMainnet({ networkType: "Nile", chainId: "0xcd8690dc" })).toBe(false);
  });
  it("rejects when the network is unknown", () => {
    expect(isTronMainnet(null)).toBe(false);
  });
});
