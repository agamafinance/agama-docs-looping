# Prices and Valuation

A wrong price is how a vault like this one gets robbed: enter too low, or leave too high. No single machine can set one.

## The path of a price

1. **The keeper** reads the fund's value on Ethereum from several nodes, which must agree, and publishes it on Stellar.
2. **The oracle** limits how far a price can move in one step. Past the limit, the feed stops until the multisig looks at it.
3. **A rise waits for the watchdog**, which reads the fund by its own nodes, and then counts gradually over 7 days in the on-chain check. A fall counts at once.
4. **The keeper proposes** the value of the vault. The vault refuses it when it is more than 0.5% from its own calculation.
5. **The watchdog recomputes** it. Within 0.1%, it is settled. If not, nothing is settled and an alert goes out.

On mainnet, step 5 ends with two human signatures out of three. The signing tool refuses any transaction that is not the settlement of the value proposed on chain.

## When something breaks

| What happens | What the system does |
|---|---|
| The keeper stops | Prices and settlements stop, an alert goes out. Requests stay on chain, and can be cancelled if they were not frozen |
| The watchdog stops | Nothing is settled |
| The fund publishes no value for 14 days | The vault no longer accepts the old one |
| The Safe holds fewer shares than the adapter counts | After 2 hours, the watchdog freezes prices, the engine and the vault |
| Someone sends USDC to the vault to move the price | It counts only at the next settlement, after the same checks |

Only the owner multisig can resume after a freeze.
