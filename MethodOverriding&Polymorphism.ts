class AnimalParent {
    makeSound(): void {
        console.log("Some animal sound");
    }
}

class DogChild extends AnimalParent {
    makeSound(): void {
        console.log("Woof");
    }
}

class CatChild extends AnimalParent {
    makeSound(): void {
        console.log("Meow");
    }
}

//..................//

class StaffMember {
    work(): void {
        console.log("Staff member is working");
    }
}

class SoftwareEngineer extends StaffMember {
    work(): void {
        console.log("Software Engineer writes code");
    }
}

class UIArtist extends StaffMember {
    work(): void {
        console.log("UI Artist designs interfaces");
    }
}
const workerOne: StaffMember = new SoftwareEngineer();
const workerTwo: StaffMember = new UIArtist();

workerOne.work();
workerTwo.work();