class whoStudent {
    name: string;
    age: number;

    constructor(name: string, age: number) {
        this.name = name;
        this.age = age;
    }

    study(): void {
        console.log(`${this.name} is studying`);
    }
}



//...practice...//

class Employee {

    name: string;
    age: number;
    department:string;

constructor (name: string, age: number,department:string){

this.name = name;
this.age = age;
this.department = department;

}

work():void {
    console.log(`${this.name} is Building App`);
}


}

const employee1 = new Employee("Kafe", 23, "CSE");

employee1.work();