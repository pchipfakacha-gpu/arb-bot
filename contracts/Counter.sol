// SPDX-License-Identifier: UNLICENSED
pragma solidity ^0.8.28;

contract Counter {

    uint public x;

    event Increment(uint by);
    event Reset();

    function inc() public {
        x += 5;
        emit Increment(1);
    }

    function incBy(uint by) public {
        require(by > 0, "incBy: increment should be positive");
        x += by;
        emit Increment(by);
    }

    function reset() public {
        x = 0;
        emit Reset();
    }

}
