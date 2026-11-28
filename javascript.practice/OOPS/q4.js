class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(this.name + " is doing general employee work.");
    }
}

class Manager extends Employee {
    work() {
        console.log(this.name + " is managing the " + this.department + " department.");
    }
}

let employee1 = new Employee("Rahul", "IT");
let employee2 = new Manager("Aditi", "HR");

employee1.work();
employee2.work();