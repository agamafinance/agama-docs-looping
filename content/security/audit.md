# Audit Status

**The contracts have not been audited.** Until they are, deposits on mainnet are capped at 5,000 USDC for the whole vault. Do not deposit more than you can afford to lose.

| | |
|---|---|
| Stage | Waiting for the external audit |
| Route | Request submitted to the Soroban Audit Bank |
| Scope | Vault, Allocation Engine, oracle, private credit adapter, Etherfuse adapter |
| Report | Published on this page, with what was fixed |

The contracts are not upgradeable, so audit fixes mean a new deployment before any outside deposit.

## What was done before it

These are our own checks. They do not replace an audit.

| Check | Result on 23 December 2026 |
|---|---|
| Contract tests | 260 passed |
| Keeper, watchdog and tooling tests | 234 passed |
| Ethereum treasury tests, some against live contracts | 25 passed |
| End-to-end run on testnet | [199 checks passed](https://github.com/agamafinance/agama-stellar-vaults/blob/main/deployments/testnet-battery.log) |
| Internal reviews | 21 passes, each finding written down. The rewrite of the vault has not had an independent review |
| Formal rules | written with Certora. Those of the current vault have not been run yet, and some earlier oracle rules were inconclusive |

- [Security log](https://github.com/agamafinance/agama-stellar-vaults/blob/main/docs/SECURITY.md)
- [Threat model](https://github.com/agamafinance/agama-stellar-vaults/blob/main/docs/threat-model/STRIDE.md)
- [Runbook](https://github.com/agamafinance/agama-stellar-vaults/blob/main/docs/RUNBOOK.md)
