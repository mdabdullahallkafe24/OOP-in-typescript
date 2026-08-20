//....define class and object...//

class Student {
  name: string;
  age: number;
  department:string;

  constructor(name: string, age: number,department:string) {
    this.name = name;
    this.age = age;
    this.department = department;
  }
}

const student1 = new Student("KAFE", 23,"CSE");


//practice task...//

class Car {
brand:string;
model:string;
year:number;

constructor(brand:string, model:string,year:number){
this.brand = brand;
this.model = model;
this.year  = year;


}
}

const car1 = new Car("Toyata","Corolla",2025);

console.log(car1.brand);
console.log(car1.model);
console.log(car1.year);



//...practice 2........//

class BankAccount {
    accountName: string;
    accountNumber: number;
    balance: number;

    constructor(
        accountName: string,
        accountNumber: number,
        balance: number
    ) {
        this.accountName = accountName;
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
}

const account1 = new BankAccount("Kafe", 123456, 50000);

console.log(account1.accountName);
console.log(account1.accountNumber);
console.log(account1.balance);
