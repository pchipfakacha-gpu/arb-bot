import test from "node:test";
import assert from "node:assert";
import { network } from "hardhat";

test("starts at 0", async () => {
  const { viem } = await network.connect();

  const counter = await viem.deployContract("Counter");

  const x = await counter.read.x();
  assert.equal(x, 0n);
});

test("inc adds 1", async () => {
  const { viem } = await network.connect();

  const counter = await viem.deployContract("Counter");

  await counter.write.inc();
  const x = await counter.read.x();

  assert.equal(x, 1n);
});

test("incBy adds custom number", async () => {
  const { viem } = await network.connect();

  const counter = await viem.deployContract("Counter");

  await counter.write.incBy([7]);
  const x = await counter.read.x();

  assert.equal(x, 7n);
});
