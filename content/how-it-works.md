# How It Works

Private credit is priced about once a week and cannot be sold in a second. So a deposit or a withdrawal is a **request**, settled at the next verified price. This follows the ERC-7540 model, brought to Stellar.

## Deposit

1. **Request.** Your USDC moves to the vault and is counted apart. It is not invested, and you can cancel.
2. **Price.** The keeper proposes the value of the vault. From then on the request is frozen and can no longer be cancelled.
3. **Check.** The watchdog, on another machine, reads Ethereum again and recomputes the value. If the two differ by more than 0.1%, it is not settled.
4. **Settlement.** Your agUSD is created at that price.
5. **Delivery.** The keeper sends it to your wallet, or you claim it yourself.

The USDC is invested after the settlement, together with the other deposits.

## Withdrawal

It works the same way, with agUSD in and USDC out. The vault pays from the USDC it holds. If that is not enough, fund shares are sold and the USDC comes back from Ethereum first.

- **There is no guaranteed delay.** With a weekly fund cycle, expect about a week, sometimes more.
- We pay requests oldest first, and a large one can be paid in parts. The contract lets the settler choose the order.
- The part that waits keeps its share of gains and losses until it is settled.

**To leave at once**, sell agUSD in the [Soroswap pool](/stellar/integrations). It pays the market price, which can be below the vault's price, and only as much as the pool holds.

## How long it takes

| | Testnet | Mainnet, until the credit fund is in production |
|---|---|---|
| Settlement | about 1 hour | usually within half an hour |
| Who settles | the watchdog, automatically | a second server, automatically, after computing the value again |

Once the credit fund is in production, settlements will follow its price, about once a week.

## Where the yield comes from

Borrowers of the credit fund pay interest, which raises the price of a fund share. At the next settlement, the price of agUSD follows. A loss lowers it for every holder at once.

**The reserve is 0%**: no cash is set aside, because idle cash earns nothing. The multisig can set a reserve later.

## The trip to Ethereum

The fund lives on Ethereum. The adapter burns USDC on Stellar through Circle's CCTP, and Circle mints the same amount to our Safe. The Safe swaps it to AUSD, the fund's payment token, and subscribes. The way back is the same in reverse, and the USDC can only return to the adapter.
