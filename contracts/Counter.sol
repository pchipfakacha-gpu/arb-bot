// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

contract Counter {
    uint256 public count;

    event Increment(uint256 newValue);
    event Decrement(uint256 newValue);

    function increment() public {
        count += 1;
        emit Increment(count);
    }

    function decrement() public {
        require(count > 0, "Counter: cannot go below zero");
        count -= 1;
        emit Decrement(count);
    }

    function incrementBy(uint256 amount) public {
        count += amount;
        emit Increment(count);
    }

    function decrementBy(uint256 amount) public {
        require(count >= amount, "Counter: underflow");
        count -= amount;
        emit Decrement(count);
    }
}
