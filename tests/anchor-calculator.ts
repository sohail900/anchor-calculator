import * as anchor from "@coral-xyz/anchor";
import { Program } from "@coral-xyz/anchor";
import { AnchorCalculator } from "../target/types/anchor_calculator";
import { describe } from "mocha";
import { assert } from "chai";

describe("Test", () => {
  // set cluster environment
  anchor.setProvider(anchor.AnchorProvider.env());

  const dataAccountKeyPair = anchor.web3.Keypair.generate();
  const program = anchor.workspace
    .anchor_calculator as Program<AnchorCalculator>;
  const signer_account = anchor.getProvider().wallet.publicKey;

  // Test:1 Initilizer
  it("Test Initilizer Instruction", async () => {
    await program.methods
      .initilizer()
      .accounts({
        newAccount: dataAccountKeyPair.publicKey,
        signer: signer_account,
      })
      .signers([dataAccountKeyPair])
      .rpc();
    const data = await program.account.accountData.fetch(
      dataAccountKeyPair.publicKey
    );
    assert.equal(data.count, 1);
  });
  // Test 2 : Add
  it("Test Add Instruction", async () => {
    await program.methods
      .add(2)
      .accounts({
        newAccount: dataAccountKeyPair.publicKey,
        signer: signer_account,
      })
      .rpc();
    const data = await program.account.accountData.fetch(
      dataAccountKeyPair.publicKey
    );
    assert.equal(data.count, 3);
  });
  // Test 3: Double
  it(" Test Double Instruction", async () => {
    await program.methods
      .double(2)
      .accounts({
        newAccount: dataAccountKeyPair.publicKey,
        signer: signer_account,
      })
      .rpc();
    const data = await program.account.accountData.fetch(
      dataAccountKeyPair.publicKey
    );
    assert.equal(data.count, 6);
  });
  // Test 4 : Minus
  it("Test Minus Instruction", async () => {
    await program.methods
      .minus(2)
      .accounts({
        signer: signer_account,
        newAccount: dataAccountKeyPair.publicKey,
      })
      .rpc();
    const data = await program.account.accountData.fetch(
      dataAccountKeyPair.publicKey
    );
    assert.equal(data.count, 4);
  });
  // Test 5 : Divide
  it("Test Divide Instruction", async () => {
    await program.methods
      .divide(2)
      .accounts({
        newAccount: dataAccountKeyPair.publicKey,
        signer: signer_account,
      })
      .rpc();
    const data = await program.account.accountData.fetch(
      dataAccountKeyPair.publicKey
    );
    assert.equal(data.count, 2);
  });
});
