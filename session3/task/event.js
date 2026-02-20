//eventEmitter lai import garne !
const EventEmitter = require('events');


//eventEmitter ko auta object banaune 
const myEmitter = new EventEmitter();


myEmitter.on("click" , function() {
    console.log("my event is clicked ");

})

myEmitter.on("greet" , (name)=>{
 console.log(`Hello ! ${name}, How are you ?`);
 
})
    

myEmitter.emit("greet", "Dipak");
myEmitter.emit("click");
