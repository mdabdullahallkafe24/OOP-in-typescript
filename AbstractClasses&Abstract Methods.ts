abstract class AccountBase {

    abstract calculateBalance(): void;

    showAccountInfo(): void {
        console.log("Bank account information");
    }
}

class SavingsAccount extends AccountBase {

    calculateBalance(): void {
        console.log("Calculating savings account balance");
    }
}

class CurrentAccount extends AccountBase {

    calculateBalance(): void {
        console.log("Calculating current account balance");
    }
}
const savings = new SavingsAccount();

savings.calculateBalance();
savings.showAccountInfo();