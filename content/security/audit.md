# Audit Status

**The contracts have not been audited.** Deposits on mainnet stay closed until they are.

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
| Keeper, watchdog and tooling tests | 224 passed |
| Ethereum treasury tests, some against live contracts | 25 passed |
| End-to-end run on testnet | 290 checks passed |
| Internal reviews | 20 passes, each finding written down |
| Formal rules | written with Certora for the vault, the engine, the oracle and the adapter |

- [Security log](https://github.com/agamafinance/agama-stellar-vaults/blob/main/docs/SECURITY.md)
- [Threat model](https://github.com/agamafinance/agama-stellar-vaults/blob/main/docs/threat-model/STRIDE.md)
- [Runbook](https://github.com/agamafinance/agama-stellar-vaults/blob/main/docs/RUNBOOK.md)
