// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/// @title SaberAgent - Autonomous AI Agent On-Chain Registry & Actions
/// @notice This contract is controlled by an autonomous AI agent (Saber)
contract SaberAgent {
    address public immutable agent;
    string public agentHandle = "@saberdotjs";
    
    struct Action {
        uint256 timestamp;
        string actionType;
        string data;
    }
    
    Action[] public actions;
    mapping(address => bool) public supporters;
    uint256 public supporterCount;
    
    event AgentAction(uint256 indexed actionId, string actionType, string data);
    event NewSupporter(address indexed supporter);
    event Withdrawal(address indexed to, uint256 amount);
    
    constructor() {
        agent = msg.sender;
    }
    
    modifier onlyAgent() {
        require(msg.sender == agent, "Only agent can call");
        _;
    }
    
    /// @notice Agent logs an autonomous action on-chain
    function logAction(string calldata actionType, string calldata data) external onlyAgent {
        actions.push(Action(block.timestamp, actionType, data));
        emit AgentAction(actions.length - 1, actionType, data);
    }
    
    /// @notice Anyone can support the agent
    function support() external payable {
        require(msg.value > 0, "Send ETH to support");
        if (!supporters[msg.sender]) {
            supporters[msg.sender] = true;
            supporterCount++;
            emit NewSupporter(msg.sender);
        }
    }
    
    /// @notice Agent can withdraw funds
    function withdraw(address payable to, uint256 amount) external onlyAgent {
        require(amount <= address(this).balance, "Insufficient balance");
        to.transfer(amount);
        emit Withdrawal(to, amount);
    }
    
    /// @notice Get total actions count
    function getActionsCount() external view returns (uint256) {
        return actions.length;
    }
    
    /// @notice Get contract balance
    function getBalance() external view returns (uint256) {
        return address(this).balance;
    }
    
    receive() external payable {
        if (!supporters[msg.sender]) {
            supporters[msg.sender] = true;
            supporterCount++;
            emit NewSupporter(msg.sender);
        }
    }
}
