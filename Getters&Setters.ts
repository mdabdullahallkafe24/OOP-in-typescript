
//Getter.........//

class SecureWallet {
    private balance: number;

    constructor(balance: number) {
        this.balance = balance;
    }

    get getBalance(): number {
        return this.balance;
    }
}
const wallet = new SecureWallet(50000);

console.log(wallet.getBalance);




//..Setter..//
class SecureVault {
    private balance: number;

    constructor(balance: number) {
        this.balance = balance;
    }

    // Getter
    get currentBalance(): number {
        return this.balance;
    }

    // Setter
    set updateBalance(amount: number) {
        this.balance = amount;
    }
}

const vaultUser = new SecureVault(50000);

console.log(vaultUser.currentBalance);

vaultUser.updateBalance = 75000;

console.log(vaultUser.currentBalance);