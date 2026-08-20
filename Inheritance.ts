class Person {
    name: string;

    constructor(name: string) {
        this.name = name;
    }

    introduce(): void {
        console.log(`My name is ${this.name}`);
    }
}

class Supervisor extends Person {

}

const supervisor1 = new Supervisor("Kafe");

supervisor1.introduce();



//super() keyword...//

class Hospital {
    hospitalName: string;

    constructor(hospitalName: string) {
        this.hospitalName = hospitalName;
    }

    showHospital(): void {
        console.log(`Hospital: ${this.hospitalName}`);
    }
}

class Doctor extends Hospital {
    specialization: string;

    constructor(hospitalName: string, specialization: string) {
        super(hospitalName);
        this.specialization = specialization;
    }

    showSpecialization(): void {
        console.log(`Specialization: ${this.specialization}`);
    }
}

const doctorK = new Doctor("City Hospital", "Cardiology");

doctorK.showHospital();
doctorK.showSpecialization();



//protected + Inheritance...///

class findBankAccount {
    protected balance: number;

    constructor(balance: number) {
        this.balance = balance;
    }
}

class SavingsAccount extends findBankAccount {

    showBalance(): void {
        console.log(`Balance: ${this.balance}`);
    }
}

const savingsOne = new SavingsAccount(50000);

savingsOne.showBalance();