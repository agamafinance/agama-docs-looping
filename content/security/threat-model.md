# Threat Model

The full STRIDE analysis, with the code and the test behind each point, is in the repository: [STRIDE.md](https://github.com/agamafinance/agama-stellar-vaults/blob/main/docs/threat-model/STRIDE.md).

## If a key is stolen

| Key | The worst it can do |
|---|---|
| Keeper | Propose a wrong value, which the vault's limits or the watchdog refuse. It can freeze requests and delay settlements meanwhile |
| Settler | Settle a value the keeper proposed, within the vault's limits, choose who is paid first, or settle nothing. On mainnet this takes two signers |
| Price reporter | Publish a price within the oracle's limits. A rise does not count until the watchdog confirms it |
| Guardian | Stop the system. It cannot resume it or move money |
| Curator, operator | Move money between the vault and its investments, within the caps and the loss budget. The destination on Ethereum is fixed |
| Ethereum bot | Only the calls the Safe allows, up to 500,000 USDC a day in each direction and 0.1% lost per swap |
| One signer of a multisig | Nothing alone |
| Two signers of the owner multisig | Change the settings and the roles. This is the strongest power in the system |

## By design

- The vault never calls back into a contract that is already running.
- A withdrawal never sends tokens during the settlement, so an account that cannot receive USDC blocks nobody.
- The contracts are not upgradeable.
