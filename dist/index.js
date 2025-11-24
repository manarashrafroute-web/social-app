"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var GenderEnum;
(function (GenderEnum) {
    GenderEnum["male"] = "male";
    GenderEnum["female"] = "female";
})(GenderEnum || (GenderEnum = {}));
const person = {
    userName: "manar",
    age: 223,
    DOB: "637264624784",
    gender: GenderEnum.female
};
const employee = {
    userName: "use",
    age: 23,
    DOB: "637264624784",
    gender: GenderEnum.male,
    salary: 2000
};
class User {
    userName;
    age;
    gender;
    salary;
    constructor(userName, age, gender, salary) {
        this.userName = userName;
        this.age = age;
        this.gender = gender;
        this.salary = salary;
    }
    getinfo() {
        return this.userName + " " + this.age + " " + this.salary;
    }
}
class Employee extends User {
    userName;
    age;
    gender;
    salary;
    constructor(userName, age, gender, salary) {
        super(userName, age, gender, salary);
        this.userName = userName;
        this.age = age;
        this.gender = gender;
        this.salary = salary;
    }
    getinfo() {
        return this.userName + " " + this.age + " " + this.salary + " " + this.gender;
    }
}
class Manager extends User {
    userName;
    age;
    gender;
    salary;
    DOB;
    constructor(userName, age, gender, salary, DOB) {
        super(userName, age, gender, salary);
        this.userName = userName;
        this.age = age;
        this.gender = gender;
        this.salary = salary;
        this.DOB = DOB;
    }
    getinfo() {
        return this.userName + " " + this.age + " " + this.salary + " " + this.gender + " " + this.DOB;
    }
}
const userObj = new Employee("manar", 22, GenderEnum.female, 3000);
const managerobj = new Manager("user", 22, GenderEnum.male, 3000, "6376488");
console.log(userObj);
console.log(userObj.getinfo());
console.log(managerobj);
console.log(managerobj.getinfo());
