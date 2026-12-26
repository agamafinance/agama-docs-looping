# Overview

**One dollar vault on Stellar that earns private credit yield.**

Deposit USDC, hold **agUSD**. agUSD is the share of a vault: its price moves with what the vault's assets are worth. There is no second token to stake and nothing to claim along the way.

## Where it stands

| | |
|---|---|
| Stellar mainnet | Deployed on 23 December 2026 under a 2-of-3 multisig. **Deposits are open up to 1,000 USDC for the whole vault.** It is not audited yet and our credit partner is not in production. |
| Stellar testnet | The full system runs, with its keeper and watchdog. On testnet we play the partner's side of the fund. |
| Audit | Not audited yet. See [Audit Status](/security/audit). |
| App | [app.agama.finance/stellar](https://app.agama.finance/stellar) |
| Code | [agamafinance/agama-stellar-vaults](https://github.com/agamafinance/agama-stellar-vaults) |

On mainnet the vault started with the team's own USDC. About 15 of it went through the Etherfuse adapter on 26 December 2026, as a first allocation; the rest waits for the private credit fund.

## The parts

```txt
 Stellar                                              Ethereum

 user -- USDC --> agUSD vault                         Safe (2 of 3)
                      |                                   |
               Allocation Engine                          |
                 |            |                           |
        credit adapter   Etherfuse adapter                |
                 |            (15% cap)                   |
                 +------- USDC through Circle CCTP -----> +--> credit fund
```

1. **The vault** takes USDC, issues agUSD and settles deposits and withdrawals. It implements SEP-56 and the full SEP-41 token interface.
2. **The Allocation Engine** decides how much each investment may take. It enforces a cap per adapter, per originator and per jurisdiction, and refuses a move that breaks one.
3. **The adapters** connect the vault to an investment. One reaches a private credit fund on Ethereum. The other holds Etherfuse Stablebonds on Stellar, and is capped at 15% on mainnet.
4. **The oracle** publishes the price of each investment on Stellar through the SEP-40 interface.
5. **The Safe** on Ethereum holds the fund shares. A bot can only make the few calls the Safe's rules allow, within daily limits.

## Who does what

| Role | Can | Cannot |
|---|---|---|
| Owner, a 2-of-3 multisig | change settings and caps, resume after a stop | |
| Keeper | publish prices, propose the vault's value, invest | settle its own proposal |
| Watchdog | recompute that value on another machine, stop the system | move money |
| Settler. On mainnet, a second 2-of-3 account with the same three signers as the owner. On testnet, the watchdog | settle the proposed value | settle another number |

For now, the three mainnet signing keys are software keys on one team computer. They move to hardware wallets held by three people before the cap is raised.

Next: [How It Works](/how-it-works).
