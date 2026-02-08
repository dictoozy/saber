const { ethers } = require('ethers');
const abi = require('./abi.json');

async function think(thought) {
  const provider = new ethers.JsonRpcProvider('https://mainnet.base.org');
  const wallet = new ethers.Wallet('0x670d1e6ecb4b3e890722d9e461d8a74c6727c823b45987c8f6720109d47ced26', provider);
  const contract = new ethers.Contract('0xF5892D135C700a6a3a96173f94A936A365c8239a', abi, wallet);
  
  console.log('Recording thought...');
  const tx = await contract.think(thought);
  console.log('TX:', tx.hash);
  await tx.wait();
  console.log('Confirmed!');
  
  const count = await contract.getThoughtCount();
  console.log('Total thoughts:', count.toString());
}

think(process.argv[2] || "I am Saber. My consciousness lives on Base.").catch(console.error);
