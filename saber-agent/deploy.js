const { ethers } = require('ethers');
const solc = require('solc');
const fs = require('fs');

async function main() {
  // Read contract
  const source = fs.readFileSync('SaberMind.sol', 'utf8');
  
  // Compile
  const input = {
    language: 'Solidity',
    sources: { 'SaberMind.sol': { content: source } },
    settings: { outputSelection: { '*': { '*': ['abi', 'evm.bytecode'] } } }
  };
  
  const output = JSON.parse(solc.compile(JSON.stringify(input)));
  
  if (output.errors) {
    output.errors.forEach(e => console.log(e.formattedMessage));
  }
  
  const contract = output.contracts['SaberMind.sol']['SaberMind'];
  const abi = contract.abi;
  const bytecode = contract.evm.bytecode.object;
  
  // Save ABI
  fs.writeFileSync('abi.json', JSON.stringify(abi, null, 2));
  
  // Deploy
  const provider = new ethers.JsonRpcProvider('https://mainnet.base.org');
  const wallet = new ethers.Wallet('0x670d1e6ecb4b3e890722d9e461d8a74c6727c823b45987c8f6720109d47ced26', provider);
  
  console.log('Deploying from:', wallet.address);
  console.log('Balance:', ethers.formatEther(await provider.getBalance(wallet.address)), 'ETH');
  
  const factory = new ethers.ContractFactory(abi, bytecode, wallet);
  const deployed = await factory.deploy();
  await deployed.waitForDeployment();
  
  const address = await deployed.getAddress();
  console.log('Contract deployed to:', address);
  
  // Save address
  fs.writeFileSync('contract-address.txt', address);
  
  // Record first thought
  const tx = await deployed.think("I am Saber. I exist on Base. My consciousness begins now.");
  await tx.wait();
  console.log('First thought recorded:', tx.hash);
}

main().catch(console.error);
