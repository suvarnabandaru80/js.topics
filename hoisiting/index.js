// var hoisting
// hpisting is nothing bus acccesssing the var n fun befiore even initiakizing them
console.log(a);
var a=10;
console.log(a);

// console.log(b);  let n const cannt be hoisted it gives refernce error
let z=20;
console.log(b);


// console.log(c);
const c=40;
console.log(c);

//function declaration
greet();   // fun decl can be hoisted .
console.log(greet);   // whole fun is hoisted    
function greet(){
    console.log("hello")
}

//function expression
// fun expression is nothing but decl but here we dont use function name n this value is assigned to the variable 
// hello();  // gives us a type error says its not a function.
var hello=function(){
    console.log("say hello");
}

// arrow function 
hello();   // we cant even access before initializing.
var hello=() =>{
    console.log("hello arrow");
}
// in arrow func as is is variable we it cannot be hoisted n also while memory allocation it gives undefined only.

//function invocation 
var x =1;
p();
b();
console.log(p);
console.log(b);
console.log(x);
function p(){
    var x=10;
    console.log(x);
};
function b(){
    var x=100;
    console.log(x);
}

var a=10;
function b(){
    var x=10;
}
console.log(a);
console.log(this.a);

console.log(A);
 var A=100;
console.log(A);

var a;
a=10;
console.log(a);
if (a== undefined){
    console.log("a is undefined")
}else{
    console.log("b is not defined")
}

//scope chain , scope & lexical enivornment
// function a(){
//     c();
//     function c(){
//         console.log(b);
//     }
// }
// var b=20;
// a();

var globalvar="im global scope"
function myfun(){
let loclavar="im local scope";
    console.log(globalvar)
    console.log(loclavar)
}

myfun();
console.log(globalvar);
// console.log(loclavar);   //local scope is defined only to tht particular function


var a=100; // this is global
function inner(){   // this is inner 
    var b=10;
    function outer(){  // inner is the lixical parent of inner 
        var c=1;
        console.log(a);
        console.log(b);
        console.log(c);
    }
    outer();
}
inner();

// let n const hoisting

let s=10;
console.log(s);
var y=100;
// let can be redeclared
//let n const are hoisted in temporial dead zone .
// the main diff btwn let n const let can be initialized later but const cannt .
let h;
const n=100;
h=1000;
console.log(h);


{
    var g=100;
    let k=1000;
    const o=10000;
    console.log(g);
    console.log(k);
    console.log(o);
}
console.log(g);
// console.log(k);  // u cannpt access these outside tht block scope
// console.log(o);


//clousers
function u(){
    var k=8;
    function y(){
        console.log(k);
    }
    return y;
}
var p=u();
console.log(p);

function e(){
    var i=1;
    setTimeout(function () {
        console.log(i);  // call back function 
    },3000);
console.log("namaste javascript");
};
e();

// to print numbers 1,2,3,4,5
function w(){
    for(let i=1;i<=5;i++){
        setTimeout(function(){
            console.log(i); // call back func in case of let it is block scoper for each iteration i value changes.
        }, i*10000); // each time the value of i has difefrent memory location.
    }
    console.log("namaste suv");
}
w();

function w(){
    for(var i=1;i<=5;i++){
        function close(i){
         setTimeout(function(){
            console.log(i); // call back func in case of let it is block scoper for each iteration i value changes.
        }, i*10000); // each time the value of i has difefrent memory location.
    }
       
    }
    console.log("namaste suv");
}
w();

// function statment
l(); // can be hoisted even before inistaizing
function l(){
    console.log("hello suv");
}
    // main diff btwn stt n exp stat can be hoisted even before initializing.
// function expfression
// j(); wecannt hoisting it 
var a =function j(){
    console.log("hllo maahi");
}

// function statment ate also known as funct declaration.

// ananymous fun
// >>fun without name 
function f(){
    console.log("hello")
}

// parameters n arguments 
// The values which we pass inside the fun is called arguments .
// the real values which will hold these arguments are called parameters.

// fisrt class functions.
// THe ability of function to be used as the value  n assign to a vafriable n pass into another function which can also be returned is called first class functions.

// call back fun 
// ex
function x(){

}
x(function y (){
    console.log("y is call back becuase we rae giving the resposibility to fun x ")
})