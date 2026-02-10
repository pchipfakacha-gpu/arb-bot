import { network } from "hardhat";

async function main() {
  const { viem } = await network.connect();

  const counter = await viem.getContractAt(
    "Counter",
    "0xcf7ed3acca5a467e9e704c703e8d87f634fb0fc9"
  );

  const before = await counter.read.x();
  console.log("Before:", before);

  await counter.write.inc();

  const after = await counter.read.x();
  console.log("After:", after);
}

main().catch(console.error);
