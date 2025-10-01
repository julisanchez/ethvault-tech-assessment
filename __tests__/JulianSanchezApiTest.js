const request = require("supertest");
const app = require("../backend/app");

jest.mock("ethers", () => {
  return {
    Contract: jest.fn().mockImplementation(() => ({
      name: async () => "TokenMock",
      symbol: async () => "TKN",
      decimals: async () => 18,
      totalSupply: async () => BigInt(1000000),
      balanceOf: async () => BigInt(5000),
    })),
    JsonRpcProvider: jest.fn(),
  };
});

jest.mock("@sendgrid/mail", () => ({
  setApiKey: jest.fn(),
  send: jest.fn(),
}));

describe("GET /api/contract/:contract", () => {
  it("Fetch ERC20 OK", async () => {
    const contractAddress = "0xdAC17F958D2ee523a2206206994597C13D831ec7"; // USDT
    const walletAddress = "0x0000000000000000000000000000000000000000";

    const res = await request(app)
      .get(`/api/contract/${contractAddress}`)
      .query({ wallet: walletAddress });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty("name");
    expect(res.body).toHaveProperty("symbol");
    expect(res.body).toHaveProperty("decimals");
    expect(res.body).toHaveProperty("totalSupply");
    expect(res.body).toHaveProperty("balance");
  });

  it("Fetch ERC20 - Invalid Address", async () => {
    const invalidAddress = "0x123"
    const res = await request(app)
      .get(`/apicontract/${invalidAddress}`) 
      .query({ wallet: "0x0000000000000000000000000000000000000000" });

    expect(res.statusCode).toBe(404);
  });
});