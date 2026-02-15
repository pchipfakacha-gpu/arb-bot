import { expect } from "chai";
import { ethers } from "hardhat";

describe("Counter", function () {

  async function deploy() {
    const Counter = await ethers.getContractFactory("Counter");
    const counter = await Counter.deploy();
    await counter.deployed();
    return counter;
  }

  it("starts at 0", async function () {
    const counter = await deploy();
    expect((await counter.count()).toNumber()).to.equal(0);
  });

  it("increments once", async function () {
    const counter = await deploy();
    await counter.increment();
    expect((await counter.count()).toNumber()).to.equal(1);
  });

  it("increments multiple times", async function () {
    const counter = await deploy();
    await counter.increment();
    await counter.increment();
    expect((await counter.count()).toNumber()).to.equal(2);
  });

  it("decrements correctly", async function () {
    const counter = await deploy();
    await counter.increment();
    await counter.decrement();
    expect((await counter.count()).toNumber()).to.equal(0);
  });

 it("reverts when decrementing below zero", async function () {
  const counter = await deploy();

  let failed = false;

  try {
    await counter.decrement();
  } catch (e) {
    failed = true;
  }

  expect(failed).to.equal(true);
});

  it("mixed increment + decrement works", async function () {
    const counter = await deploy();
    await counter.increment();
    await counter.increment();
    await counter.decrement();
    expect((await counter.count()).toNumber()).to.equal(1);
  });

});
