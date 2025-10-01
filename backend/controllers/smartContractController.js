const ethers = require("ethers")
const asyncErrorHandler = require("../middlewares/helpers/asyncErrorHandler");
const ErrorHandler = require("../utils/errorHandler");

const erc20Abi = [
    "function name() view returns (string)",
    "function symbol() public view returns (string)",
    "function decimals() public view returns (uint8)",
    "function totalSupply() public view returns (uint256)",
    "function balanceOf(address) public view returns (uint256 balance)"
];

const provider = new ethers.JsonRpcProvider(process.env.RPC_URL);

// Fetch Smart Contract
exports.fetchSmartContract = asyncErrorHandler(async (req, res, next) => {
    const contractAddress = req.params.contract;
    const walletAddress = req.query.wallet || "0x0000000000000000000000000000000000000000";

    if (!ethers.isAddress(contractAddress)) {
        return next(new ErrorHandler("Contract not found", 404));
    }

    const contract = new ethers.Contract(contractAddress, erc20Abi, provider);

    const [name, symbol, decimals, totalSupply, balance] = await Promise.all([
    contract.name(),
    contract.symbol(),
    contract.decimals(),
    contract.totalSupply(),
    contract.balanceOf(walletAddress)
    ]);

    const data = {
        name,
        symbol,
        decimals: Number(decimals),
        totalSupply: totalSupply.toString(),
        balance: balance.toString()
    };

    res.status(200).json(data);
});