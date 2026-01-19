//Immediately Invoked Function Expressions(IIFE)  - function is executed immediately 
// very simple put that function in paranthesis and ()after it 
//1st paranthesis for function definition
// 2nd paranthesis  for execution
// Interview answer:there will be probelm in global scope pollution sometimes
//IIFE is used to execute a function immediately while keeping variables private and avoiding global scope pollution.
(function chai() {
    console.log(`DB CONNECTED`);

})(); //executed immediately
//*****compulsoryly put semicolon  , if you dont put -> ERROR , to end node and run another node put semicolon

((name) => {
    console.log(`${name} Arrow function db connected`)
})("bhu");

((name) => {
    console.log(`${name} Arrow function db connected`)
})("bhu")

console.log("hi");

//Javascript Execution Context

//1)Global Execution Context :this , in thread . remember JS is single threaded
//2)Functional Execution Context
//3)Eval Execution Context

//java code -> Memory creation phase:space is allocated
//          -> Execution phase

// global Execution -> Memory phase ->execution phase
// in execution phase if we get a function , ion context get another exection context : new variable environment + execution thread
// no.of times you call functions memory and execution phases are run; return  value to  parent exection context ..->...global exection context 
// and execution context of function is deleted 
//if function called again again memory phase and execution phase 

//CALL STACK -LIFO 
//  
//   4) three()
//   3) two()
//   2) one()
//   1) global exe