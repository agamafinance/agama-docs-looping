# Risks

You can lose part or all of what you deposit. These are the main ways.

**Credit.** The fund lends to real borrowers. If they do not repay, agUSD loses value for every holder at once. There is no insurance and no protected class.

**One investment.** At launch all the capital goes to a single fund.

**Liquidity.** A withdrawal waits for the fund's cycle, with no guaranteed delay. The Soroswap pool is immediate, but small, and can pay less than the vault's price.

**Smart contracts.** They have not been audited. A bug could cost everything in the vault.

**People and keys.** The owner multisig can change the settings. On mainnet its keys are software keys for now, weaker than hardware wallets: someone who stole two of them would control the settings. They move to hardware wallets before the deposit cap is raised.

**Dependencies.** Circle for USDC and CCTP, the partner fund and its published value, AUSD and its pool with USDC, Ethereum and Stellar. A failure of one can delay withdrawals or cause a loss.

**USDC.** The vault counts in USDC. If USDC loses its peg, so does agUSD.
