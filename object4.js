
function person (name,merek,color,size,price,) {
    this.name = name;
    this.merek = merek;
    this.color = color;
    this.size = size;
    this.price = price;
    
    delete this.merek;  
    this.greet = function() {
        console.log("name " + this.name);
        console.log("merek " + this.merek);
        console.log("color " + this.color);
        console.log("size " + this.size);
        console.log("price " + this.price);

    } 
}
let john = new person("Air jordan","nike","white" , 42 , 990000)
console.log("name person : " + john.name);
john.greet();

// console.log(john);
// console.log("age person : " +john.age);
// console.log("address person : " +john.address);