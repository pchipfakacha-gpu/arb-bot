import { network } from "hardhat";

async function main() {
  const { viem } = await network.connect();

  const counter = await viem.deployContract("Counter");

  console.log("✅ Counter deployed to:", counter.address);
}

main().catch(console.error);
