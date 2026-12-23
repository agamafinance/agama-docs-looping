# agUSD

agUSD is the vault's share. **It is not a stablecoin and not pegged to one dollar**: its price is the value of the vault divided by the number of agUSD.

| | |
|---|---|
| Standards | SEP-56 vault, SEP-41 token |
| Asset | USDC, Circle's contract on Stellar |
| Decimals | 7 |
| Smallest deposit or withdrawal | 1 USDC, 1 agUSD |
| Fees | 0% on entry, exit, management and performance |

The exit fee can never rise on this deployment: the contract only lets it go down from where it started. The other fees can be set by the multisig, within limits written in the contract.

## What moves the price

- The interest earned by the fund, at each settlement.
- A credit loss, at once and for every holder.
- The small cost of buying and selling fund shares.

Sending agUSD to someone else does not change the price. The vault publishes no APY.

## SEP-56, with requests

The interface is the standard one. Because the price is not known when you ask, `deposit`, `mint`, `redeem` and `withdraw` **claim** a settled request, `max_*` return what can be claimed, and `preview_*` refuse. Integrators should call `request_deposit` and `request_redeem` first. See [Soroban Contracts](/stellar/contracts).
