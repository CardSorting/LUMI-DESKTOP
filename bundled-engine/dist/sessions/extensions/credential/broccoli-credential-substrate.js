/**
 * Zero-GC in-memory storage substrate for credential accounts in Broccolidb.
 */
export class BroccoliCredentialSubstrate {
    accounts = new Map();
    addAccount(account) {
        this.accounts.set(account.id, account);
    }
    updateAccount(account) {
        this.accounts.set(account.id, account);
    }
    removeAccount(accountId) {
        this.accounts.delete(accountId);
    }
    getAccount(accountId) {
        return this.accounts.get(accountId);
    }
    listAccounts(provider) {
        const list = Array.from(this.accounts.values());
        if (provider) {
            return list.filter((a) => a.provider === provider);
        }
        return list;
    }
    clear() {
        this.accounts.clear();
    }
}
