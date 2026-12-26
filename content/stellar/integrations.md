# Ecosystem Integrations

| Integration | What it does | Mainnet | Testnet |
|---|---|---|---|
| **Circle USDC** | the vault's only asset | live | live |
| **Soroswap** | agUSD/USDC pool, the immediate exit at market price | live, about $100 | live |
| **Circle CCTP** | USDC between Stellar and Ethereum, with no third-party bridge | set up, not used yet | live |
| **Etherfuse** | adapter for Stablebonds | live: about 15 USDC in CETES, 15% cap | deployed, 0% cap |
| **OpenZeppelin** | vault, token, ownership and pause libraries | live | live |
| **Stellar Wallets Kit** | wallet connection, Freighter among others | live | live |

## Why a fund on Ethereum

At launch the capital goes to one private credit fund, and that fund is issued on Ethereum. Stellar keeps the token, the vault, the price and every deposit and withdrawal. Only the invested USDC crosses, through CCTP.

## Why Etherfuse stays small

Stablebonds are government bonds. CETES, the one the adapter is set up for, also carries the Mexican peso's moves. That is another product than private credit in dollars, so it is capped at 15% and holds about 15 USDC, a first allocation with the team's own money. The multisig can change the cap without a new deployment.
