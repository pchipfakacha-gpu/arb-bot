import hre from "hardhat";

async function main() {
  const { viem } = await hre.network.connect();

  const publicClient = await viem.getPublicClient();

  const address = "0xcf7ed3acca5a467e9e704c703e8d87f634fb0fc9";

  const counter = await viem.getContractAt("Counter", address);

  const value = await counter.read.x();

  console.log("Current counter value:", value);
}

main();
