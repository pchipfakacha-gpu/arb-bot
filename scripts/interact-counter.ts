import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const address = process.env.COUNTER_ADDRESS!;

  const counter = await ethers.getContractAt("Counter", address);

  const before = await counter.count();
  console.log("Before:", before.toString());

  const tx = await counter.increment();
  await tx.wait();

  const after = await counter.count();
  console.log("After:", after.toString());
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
