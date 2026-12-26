# Soroban Contracts

Written in Rust with the [OpenZeppelin Stellar Contracts](https://github.com/OpenZeppelin/stellar-contracts). The source and the full interface are in [agama-stellar-vaults](https://github.com/agamafinance/agama-stellar-vaults).

Amounts are `i128` with 7 decimals: `10000000` is one unit.

## Vault

| Call | Who | What |
|---|---|---|
| `request_deposit(assets, controller, owner)` | the owner of the USDC | moves USDC to the vault and opens a request |
| `request_redeem(shares, controller, owner)` | the owner of the agUSD | the same for a withdrawal |
| `propose_valuation(total_assets)` | keeper | proposes a value and freezes the requests made so far |
| `settle(total_assets, mode, redeem_picks)` | settler | settles exactly the proposed value |
| `deposit`, `mint` | anyone, to the requester only | delivers settled agUSD |
| `redeem`, `withdraw` | anyone, to the requester only | delivers settled USDC |
| `set_max_cap(assets)` | owner | the most the vault takes; 0 closes deposits and leaves withdrawals open |

A request can be cancelled until a value is proposed.

| View | Returns |
|---|---|
| `total_assets()` | the last settled value, adjusted for what entered or left since |
| `live_valuation()` | what the assets are worth on chain now |
| `liquid_assets()` | USDC that belongs to holders and is free |
| `proposed_valuation()` | the value waiting to be settled, if any |

A proposal is refused when it is more than 0.5% away from `live_valuation()`, or when it moves the share price faster than the vault's limits.

## Allocation Engine

`allocate(adapter, amount)` and `deallocate(adapter, amount)`, by the curator. Every allocation is checked against the reserve floor and the caps per adapter, originator and jurisdiction. It takes up to 10 adapters, so a new investment is a new adapter on the same vault, not a new token.

## Adapters

Each one reports `total_value()` and `available()`, and takes or returns USDC for the Engine only.

- **Private credit.** Sends USDC to our Safe through CCTP, records the fund shares bought, and takes the proceeds of a sale straight from CCTP. What purchases and sales may lose is bounded by a weekly budget.
- **Etherfuse.** Holds Stablebonds on Stellar. Its cap is 15% on mainnet, 0% on testnet.

## Oracle

SEP-40: `lastprice`, `price`, `prices`, `decimals`, `resolution`, `base`, `assets`. See [Prices and Valuation](/security/valuation).
