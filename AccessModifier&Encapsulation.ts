//public..//

class bankAccount {
public bankName:string;
constructor(bankName:string){
this.bankName=bankName;

}
}

const bankAccountUser = new bankAccount("ISLAMI BANK");
console.log(bankAccountUser.bankName);



//private ...//

class DigitalWallet {
    public ownerName: string;
    private balance: number;

    constructor(ownerName: string, balance: number) {
        this.ownerName = ownerName;
        this.balance = balance;
    }

    showBalance(): void {
        console.log(this.balance);
    }
}

const walletUser = new DigitalWallet("Kafe", 25000);
console.log(walletUser.ownerName);
//console.log(walletUser.balance);




//protected ..//

class Vehicle {
    protected brand: string;

    constructor(brand: string) {
        this.brand = brand;
    }
}

class Motorcycle extends Vehicle {

    showBrand(): void {
        console.log(this.brand);
    }
}

const bikeUser = new Motorcycle("Yamaha");

bikeUser.showBrand(); 