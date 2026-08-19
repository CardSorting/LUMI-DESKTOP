import type { CredentialAccount, IBroccoliCredentialSubstrate } from "../../../core/contracts/credential.contracts.js";
/**
 * Zero-GC in-memory storage substrate for credential accounts in Broccolidb.
 */
export declare class BroccoliCredentialSubstrate implements IBroccoliCredentialSubstrate {
    private readonly accounts;
    addAccount(account: CredentialAccount): void;
    updateAccount(account: CredentialAccount): void;
    removeAccount(accountId: string): void;
    getAccount(accountId: string): CredentialAccount | undefined;
    listAccounts(provider?: string): readonly CredentialAccount[];
    clear(): void;
}
