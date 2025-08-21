// membuat object dengan new object  
 
let car = new Object(); 
car.brand = "toyota"; 
car.model = "carolla"; 
car.year = 2021; 
car.color = "white"; 
car.capasity = "2 person"; 
car.fuel = "pertamax"; 
 
delete car.brand;
console.log("nama brand : " + car.brand); 
console.log("nama model : " + car.model); 
console.log("year : " + car.year); 
console.log("color : " + car.color); 
console.log("capasity : " + car.capasity); 
console.log("fuel : " + car.fuel);

// console.log(car);