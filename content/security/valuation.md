# Prices and Valuation

A wrong price is how a vault like this one gets robbed: enter too low, or leave too high. Setting one takes two machines.

## The path of a price

1. **The keeper** reads the fund's value on Ethereum from several nodes, which must agree, and publishes it on Stellar.
2. **The oracle** limits how far a price can move in one step. Past the limit, the feed stops until the multisig looks at it.
3. **A rise waits for the watchdog**, which reads the fund itself, and then counts gradually over 7 days in the on-chain check. A fall counts at once.
4. **The keeper proposes** the value of the vault. The vault refuses it when it is more than 0.5% from its own calculation.
5. **The watchdog recomputes** it. Within 0.1%, it is settled. If not, nothing is settled and an alert goes out.

On mainnet, while the credit fund is not in production, both machines also check the CETES price on chain against Etherfuse's own and stop past 1% of difference. The contract itself refuses a value more than 0.5% from its own. Changing a setting still takes two signatures out of three; for now those three keys are on one team computer.

## When something breaks

| What happens | What the system does |
|---|---|
| The keeper stops | Prices and settlements stop, an alert goes out. Requests stay on chain, and can be cancelled if they were not frozen |
| The watchdog stops | Nothing is settled |
| The fund publishes no value for 14 days | The keeper stops relaying its price. The contract itself refuses a price relayed more than 14 days ago |
| The Safe holds over 2% fewer shares than the adapter counts | After 2 hours, the watchdog freezes prices, the engine and the vault |
| Someone sends USDC to the vault to move the price | It counts only at the next settlement, after the same checks |

Only the owner multisig can resume after a freeze.
