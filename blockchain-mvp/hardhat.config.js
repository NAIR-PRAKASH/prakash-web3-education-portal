require("@nomicfoundation/hardhat-toolbox");
require("@nomicfoundation/hardhat-verify");
require('dotenv').config();

const {PRIVATE_KEY, INFURA_API_URL, ETHERSCAN_API_KEY} = process.env;

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.27",
  networks: {
    sepolia: {
      url:INFURA_API_URL,
      accounts:[PRIVATE_KEY],
      chainId:11155111,
    
    },
  },

  etherscan:{
    apiKey: ETHERSCAN_API_KEY,
  },
};


console.log();