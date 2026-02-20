class student {
   
    constructor(name , age) {
        this.age= age;
        this.name =name;
    }


// method
read(){
    console.log(`${this.name} is reading , who is ${this.age} years of old.`);
    
   }

}
// creating an object
let student1 = new student("Dipak shah" , 22);
student1.read();