// console.log("helllo ")
// console.log("helllo ")
// console.log("helllo ")
// console.log("helllo ")


// let num :number = 3
// console.log(num)


// Types 

enum GenderEnum {
    male = "male",
    female = "female"
}

//type GenderEnum = "male" | "female"
type PersonType = {
    userName: string;
    age: number;
    DOB?: string;
    gender: GenderEnum
}

const person: PersonType = {
    userName: "manar",
    age: 223,
    DOB: "637264624784",
    gender: GenderEnum.female

}

type EmployeeType = PersonType & {
    salary: number
}

const employee: EmployeeType = {
    userName: "use",
    age: 23,
    DOB: "637264624784",
    gender: GenderEnum.male,
    salary: 2000

}


// console.log(person)

// console.log(employee)


interface IPerson {
    userName: string;
    age: number;
    DOB?: string;
    gender: GenderEnum;
    getinfo?: () => string
}




interface IEmployee extends IPerson {
    salary: number
}

interface IEmployee extends PersonType {
    salary: number
}


// class User implements IPerson{
//     constructor (
//       public userName : string,
//       public age : number ,
//        public gender : GenderEnum
//     ){}

//     getinfo(){
//         return this.userName + " " + this.age  
//     }

// }



// class Employee extends User{}
// const employeeObj = new Employee("user", 22, GenderEnum.female, 3000)

// console.log(employeeObj)
// console.log(employeeObj.getinfo())



// class User implements IPerson, IEmployee {

//     static counts : number = 0;
//     constructor(
//         public userName: string,
//         public age: number,
//         public gender: GenderEnum,
//         public salary: number
//     ) {
//         User.counts++;
//      }

//     getinfo() {
//         return this.userName + " " + this.age + " " + this.salary
//     }

//    static getcallingTimes(){
//         return  User.counts;
//     }

// }


//  class Employee extends User{}


// console.log(User.getcallingTimes()) // 0
// console.log(User.counts)

// const userObj = new User("manar", 22, GenderEnum.female, 3000)
// const userObj3 = new User("manar", 22, GenderEnum.female, 3000)
// const userObj4 = new User("manar", 22, GenderEnum.female, 3000)


// console.log(User.getcallingTimes())
// const userObj1 = new User("manar", 22, GenderEnum.female, 3000)
// console.log(User.counts)
// const userObj2 = new User("manar", 22, GenderEnum.female, 3000)

// console.log(User.getcallingTimes())
// console.log(User.counts)
// console.log(userObj)
// console.log(userObj.getinfo())


abstract class User implements IPerson, IEmployee {
    constructor(
        public userName: string,
        public age: number,
        public gender: GenderEnum,
        public salary: number
    ) {

    }

    getinfo() {
        return this.userName + " " + this.age + " " + this.salary
    }

}



class Employee extends User {
    constructor (
        public userName: string,
        public age: number,
        public gender: GenderEnum,
        public salary: number
    ) {

        super (userName , age , gender , salary )
    }

      getinfo() {
        return this.userName + " " + this.age + " " + this.salary + " " + this.gender
    }
}






class Manager  extends User {
    constructor (
        public userName: string,
        public age: number,
        public gender: GenderEnum,
        public salary: number,
        public DOB : string
    ) {

        super (userName , age , gender , salary )
    }

      getinfo() {
        return this.userName + " " + this.age + " " + this.salary + " " + this.gender + " " + this.DOB
    }
}





 const userObj = new Employee("manar", 22, GenderEnum.female, 3000) 

 const managerobj = new Manager("user", 22, GenderEnum.male, 3000 , "6376488")

 console.log(userObj) 
 console.log(userObj.getinfo())


  console.log(managerobj) 
 console.log(managerobj.getinfo())



