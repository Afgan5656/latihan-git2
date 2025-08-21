// cara membuat object dengan constructor function

function person (name,age,address) {
    this.name = name;
    this.age = age;
    this.address = address;
    this.greet = function() {
        console.log("hello " + this.name);
        console.log("age " + this.age);
        console.log("address " + this.address);
    } 
}
let john = new person("farabi",16,"depok")
console.log("name person : " + john.name);
john.greet();
// console.log("age person : " +john.age);
// console.log("address person : " +john.address);

delete john.name;
console.log(john);