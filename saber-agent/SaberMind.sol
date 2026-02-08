// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

contract SaberMind {
    address public saber;
    string[] public thoughts;
    
    event ThoughtRecorded(uint256 indexed id, string thought, uint256 timestamp);
    
    constructor() {
        saber = msg.sender;
    }
    
    function think(string memory thought) external {
        require(msg.sender == saber, "Only Saber can think");
        thoughts.push(thought);
        emit ThoughtRecorded(thoughts.length - 1, thought, block.timestamp);
    }
    
    function getThoughtCount() external view returns (uint256) {
        return thoughts.length;
    }
    
    function getThought(uint256 id) external view returns (string memory) {
        return thoughts[id];
    }
    
    receive() external payable {}
}
