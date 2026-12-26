# Deployments

## Stellar mainnet

Deployed on 23 December 2026. **Deposits are open since 26 December 2026, up to 5,000 USDC for the whole vault.** Only the multisig can change that cap. Requests are settled automatically, usually within half an hour, with no guaranteed delay.

| Contract | Standard | Address |
|---|---|---|
| agUSD vault | SEP-56, SEP-41 | [`CD2AZ7QNAV77GANJMOO2PGNZORFOZZ7BUKBAXOXDGBO6TJTOI2K5ZLE4`](https://stellar.expert/explorer/public/contract/CD2AZ7QNAV77GANJMOO2PGNZORFOZZ7BUKBAXOXDGBO6TJTOI2K5ZLE4) |
| Allocation Engine |  | [`CBDJUOSMMHXS3XK4SXNGVHF6V3FKITLAHWWDRVXKQM4ALFBYYK4HP2EG`](https://stellar.expert/explorer/public/contract/CBDJUOSMMHXS3XK4SXNGVHF6V3FKITLAHWWDRVXKQM4ALFBYYK4HP2EG) |
| Oracle | SEP-40 | [`CBZEYENET5OUY2UV4EYGFNDTKUG2BPAWC25EYKDGYOSAIZE4O7GNC2M7`](https://stellar.expert/explorer/public/contract/CBZEYENET5OUY2UV4EYGFNDTKUG2BPAWC25EYKDGYOSAIZE4O7GNC2M7) |
| Private credit adapter |  | [`CAJDX4B5NR33A73RR5EJCWUX2CFLREJ7ECFZ7RQLOYSHGQK6UFBUYUI3`](https://stellar.expert/explorer/public/contract/CAJDX4B5NR33A73RR5EJCWUX2CFLREJ7ECFZ7RQLOYSHGQK6UFBUYUI3) |
| Etherfuse adapter, 15% cap |  | [`CBYPWEOTDLFLZNNOMYCRH2DWSGGLX3H2Z52C7O2PWFUWH7MWL4UIXKRN`](https://stellar.expert/explorer/public/contract/CBYPWEOTDLFLZNNOMYCRH2DWSGGLX3H2Z52C7O2PWFUWH7MWL4UIXKRN) |
| agUSD/USDC pool | Soroswap | [`CDHHJIN2QU6IH2HJ5UFJ7L2663DXNUZ63Z3EQZIE3ULTIS6PGEVIJRKA`](https://stellar.expert/explorer/public/contract/CDHHJIN2QU6IH2HJ5UFJ7L2663DXNUZ63Z3EQZIE3ULTIS6PGEVIJRKA) |
| USDC | Circle | [`CCW67TSZV3SSS2HXMBQ5JFGCKJNXKZM7UQUWUZPUTHXSTZLEO7SJMI75`](https://stellar.expert/explorer/public/contract/CCW67TSZV3SSS2HXMBQ5JFGCKJNXKZM7UQUWUZPUTHXSTZLEO7SJMI75) |

| Account | Address |
|---|---|
| Owner, 2 of 3 | [`GCXRDJDDPVYOW5ESTJJRWS42STBNRKDXJYUVWNLJIGECBWHL7PKNCSVC`](https://stellar.expert/explorer/public/account/GCXRDJDDPVYOW5ESTJJRWS42STBNRKDXJYUVWNLJIGECBWHL7PKNCSVC) |
| Settler, one key on its own server | [`GDQG5ZTTOHRBUT7U53A63AJL5QOGEVVNKR2NDAZSQ46AL7MVCNBAWE3C`](https://stellar.expert/explorer/public/account/GDQG5ZTTOHRBUT7U53A63AJL5QOGEVVNKR2NDAZSQ46AL7MVCNBAWE3C) |
| Settler until 26 December 2026, 2 of 3 | [`GBCNH5PUGJEGJ4DZU6PA55AONPS3YHYPQ5W6O5GBEXGWXON74GHNUVGE`](https://stellar.expert/explorer/public/account/GBCNH5PUGJEGJ4DZU6PA55AONPS3YHYPQ5W6O5GBEXGWXON74GHNUVGE) |
| Treasury Safe on Ethereum, 2 of 3 | [`0x576aFC46A2eACfE0D58Cb9C90269Df5aC702564D`](https://etherscan.io/address/0x576aFC46A2eACfE0D58Cb9C90269Df5aC702564D) |

### What was run there, with the team's own USDC

| Step | Transaction |
|---|---|
| Deposit request of 170 USDC | [a735263b](https://stellar.expert/explorer/public/tx/a735263b8c9900ae047570eea04d67ef059ba06ed65b022245a9139901c63b65) |
| Settlement, signed 2 of 3 | [9ebc8cc8](https://stellar.expert/explorer/public/tx/9ebc8cc8ed192c2e1aed0ef882d7319512059c39a952004d188a1ea56cd79f18) |
| agUSD/USDC pool created on Soroswap | [01ccf070](https://stellar.expert/explorer/public/tx/01ccf070fd311021fe18a1a6eba98e91041c53875fe0f4f5d8489e04537f634e) |
| Swap through the Soroswap router | [80cce995](https://stellar.expert/explorer/public/tx/80cce995bfa920d99a364d0350c5f9b89cfa68ab98486b0c8c25d902a92f06ba) |
| Withdrawal request of 10 agUSD | [4167761f](https://stellar.expert/explorer/public/tx/4167761f5bbd4607b37e0ded589501e2113a7f943f9ec32c927a09f9aeeb75e8) |
| Settlement, signed 2 of 3 | [585cd9e6](https://stellar.expert/explorer/public/tx/585cd9e60f764d41581631acc9abe2b3d229d74c26cc6bc9942c6914d074614e) |
| USDC paid out | [56da3488](https://stellar.expert/explorer/public/tx/56da34884ae4e95b5d15187f321aadd79c7bf4ac81199fac3bca0751ff9fa17c) |
| Deposits closed | [21ebfc9c](https://stellar.expert/explorer/public/tx/21ebfc9c6a8e003649d4ffb31f3eb9395da0c8c12437b534296aaa7d9e68cd72) |
| CETES price opened, cap raised to 15%, signed 2 of 3 | [a66b93f9](https://stellar.expert/explorer/public/tx/a66b93f9da68d5e061f6d6e84a708b10329e2f1ce851208d20352db3b6ff37fb) |
| 20 USDC allocated to the Etherfuse adapter | [08d138c0](https://stellar.expert/explorer/public/tx/08d138c0ffbe56420ad1b9283dd504a70eb45d3c9db95ab7ea244006d07d6fd1) |
| CETES delivered to the adapter | [b43c1b86](https://stellar.expert/explorer/public/tx/b43c1b868592eb254e882d91651b4944bda072e5cbfe9e583068463c6dd2c500) |
| A quarter sold back, USDC delivered | [3c4c48b8](https://stellar.expert/explorer/public/tx/3c4c48b867f86ac8ecf29392b802de0a0a183e8f5ee6b03753b35309031ee1dc) |
| USDC returned to the vault | [389f5ca4](https://stellar.expert/explorer/public/tx/389f5ca44fa3730ad08d765eb308c5b5b3a08eb56ca5c8543e87cf3ce0a93ac6) |
| Deposit cap raised to 5,000 USDC, signed 2 of 3 | [d40b1c0c](https://stellar.expert/explorer/public/tx/d40b1c0c0e3f875a848cb770cd9ab984cb66d5946371fb73b0e8c56e52ada163) |
| Owner's signers replaced by three hardware wallets | [baad8421](https://stellar.expert/explorer/public/tx/baad842107dfd2e44f6d89f5e8f34c72d48bd8311c74ae36a99f9de6a9ef8519) |
| Deposit cap first set to 1,000 USDC, signed 2 of 3 | [465410d3](https://stellar.expert/explorer/public/tx/465410d31f8307cef4733c70267cbea9dfead5b808587ff66f188927302f94ba) |
| Deposit request of 5 USDC | [af8dfec6](https://stellar.expert/explorer/public/tx/af8dfec6774f0dc382a3b78ef825184e07974c01f8c5a7b0d1a2ea518d2a7057) |
| Its settlement, signed 2 of 3 | [0fa833e3](https://stellar.expert/explorer/public/tx/0fa833e35787a7abe2537cfde0452eb45fd747a644b85c34397b134d217f03be) |
| Withdrawal request of 2 agUSD | [f95831cd](https://stellar.expert/explorer/public/tx/f95831cd410f7f3b1be23b9892b9a4353f06f7e6c0c2c6d2ae376bb65c006743) |
| Its settlement, signed 2 of 3 | [ffeef763](https://stellar.expert/explorer/public/tx/ffeef763b0ff3c5877321cead4b2b0250359123e0ef52e3791a9c872efeeac15) |
| USDC paid out | [a3d896bb](https://stellar.expert/explorer/public/tx/a3d896bb1a1950d07c79998521e48ccf0970a6670443df5f3bbe5e782cb9eec0) |

The pool holds about 50 USDC and 50 agUSD. It is there to show the route works, not to trade: 5 USDC would move its price by about 20%.

A monitoring service checks the contracts, their owners and the vault's balance every 15 minutes. Two servers settle the requests, one key each: the first proposes the vault's value, the second computes it again and settles it.

## Stellar testnet

The full system, with its keeper and watchdog. Try it at [app.agama.finance/stellar?network=testnet](https://app.agama.finance/stellar?network=testnet).

| Contract | Address |
|---|---|
| agUSD vault | [`CDDXK7ULQ76RMYQ5YQZAH2NJEXXVFBDYO77QFT6P3VRNIPVM6P36DOVT`](https://stellar.expert/explorer/testnet/contract/CDDXK7ULQ76RMYQ5YQZAH2NJEXXVFBDYO77QFT6P3VRNIPVM6P36DOVT) |
| Allocation Engine | [`CCDPRPQPGSD6XGQPSXILBCKQEHALPLUBQ7C73W3KNKYHYBPOC57W7B7Q`](https://stellar.expert/explorer/testnet/contract/CCDPRPQPGSD6XGQPSXILBCKQEHALPLUBQ7C73W3KNKYHYBPOC57W7B7Q) |
| Oracle | [`CBADWRMWGXUJBMFIL2BENOCNIHBGGNQLQAVJ26PTDVJA3NZIW5LIZQER`](https://stellar.expert/explorer/testnet/contract/CBADWRMWGXUJBMFIL2BENOCNIHBGGNQLQAVJ26PTDVJA3NZIW5LIZQER) |
| Private credit adapter | [`CCNSUNAWD7VG3ZKD5YVY2LYYHN5QNZ2OQMJM2H65N7T7S7MAMSQ7F3QH`](https://stellar.expert/explorer/testnet/contract/CCNSUNAWD7VG3ZKD5YVY2LYYHN5QNZ2OQMJM2H65N7T7S7MAMSQ7F3QH) |
| Etherfuse adapter | [`CBQ2D42JGIFT4HL72XTAGALKI2SKHWB4G67UWGG4FQ7TLMP7UHGW5HQQ`](https://stellar.expert/explorer/testnet/contract/CBQ2D42JGIFT4HL72XTAGALKI2SKHWB4G67UWGG4FQ7TLMP7UHGW5HQQ) |
| agUSD/USDC pool | [`CDLGTQB4XNHPTFX6BMCFDWPU346SUE7232HUF5R744SLHLHOOZPKHV7N`](https://stellar.expert/explorer/testnet/contract/CDLGTQB4XNHPTFX6BMCFDWPU346SUE7232HUF5R744SLHLHOOZPKHV7N) |

## Upgrades

The contracts are **not upgradeable**. A fix means a new deployment, listed here.

The first version of Agama is in the [archive](/archive/stellar/deployments).
