import { ethers } from "hardhat";
import * as dotenv from "dotenv";

dotenv.config();

async function main() {
  const Counter = await ethers.getContractFactory("Counter");

  const counter = await Counter.deploy();

  await counter.deployed(); // ✅ v5 syntax

  console.log("Counter deployed to:", counter.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
