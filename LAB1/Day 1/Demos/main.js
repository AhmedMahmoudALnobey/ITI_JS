// alert("hello from external ..........")
// function funcName(){

// }

//call func
//funcName()

// function sayHello(){
//     alert("hello MEARN.........")
// }

// call
// sayHello()

//print data==============================================================================

//alert("hello alert..................")
/*console.log("hello from  console...........")
// document.write("hello .......")*/
// document.write("<h1>hello...</h1>")

//variables =============================================================================

//Nameing===================================================

//first_name  , firstname ,  _firstName , $firstname  , firstname

//pascal case   ===> FirstName

//camel case    ==> firstName

//data types ============================================================================

//primitive types
/**
 * string
 * number
 * boolean
 * null
 * undefiend
 */

//non-primitive types

/**
 * object
 * array
 */

//declarations ===================================================================

// var ===> in classic js  ,ES6 ==> let ,const
//var , let ,const

/*var variableName; ===> declarations
variableName=value   ==> initialization  */

/*var variableName=value ; */

// var x=10;
//  console.log(x);
//  console.log(typeof x );

//  var str="hello"
//  console.log(str);
//  console.log(typeof str );

//  var  isActive=true;
//  console.log(typeof isActive );

//  var x=null   //null value
//  console.log(x);

//  var y; //undefiend
//  console.log(y);

//non-primitvies
//object
// var obj={
//     // key:value
//     name:"ali",
//     age:20
// }

//array
//var arr=[10,2,3,"hello"]

//var , let ,const ============================================

// var ===>reassign
/*var x=5;
x=6
console.log(x);*/

// var ===>redeclare
/*var x=5;
var x=6
console.log(x);*/

//let  ===>reassign
// let x=5;
// x=10
// console.log(x);

// let  ===>cant not redeclare
// let x=5
// let x=6  //error...........

// const  ===>cant not redeclare  or reassign
// const x=10
// x=30 //error
// console.log(x);

//hoisting=============================================================================

//var x;
//x=undefiend
// console.log(x);   //var hoisting  ==>declaration , initialize
// var x=10;
// console.log(x);

//let y ;   //declare  , js ==> not initialize
// console.log(y);
// let y=10

// console.log(z);
// const z=10

// "use strict";    //es next
// var x=10;
// console.log(x);

//scopes================================================================================

//local scope
//global scope

// var x=10  //global scope
// function sum(){
//     console.log(x);
//     var z=9   //local scope
//     console.log(z);

// }
// //console.log(z); //error
// sum()

//block-scope  ==> let

// function sum(){
//     var x=10    //global scope
//     if(x>=10){
//         var x=20
//         console.log(x); //20

//     }
//     console.log(x); //20

// }

// sum()

// function sum(){
//     let x=10    //global scope
//     if(x>=10){
//        let  x=20    //let is block scope
//         console.log(x); //20

//     }
//     console.log(x); //10

// }

// sum()

//operators==========================================================================
// x+y   ==> x , y ==>operand , + operator

/**
 * Arithmetic operator (+ , - ,* ,/,%,++,--)
 * Assignment operators (= , += ,-=)
 * comparsion operator (==,===, < ,> ,!=)
 * logical operator  (&& , ||, !)
 * ternary operator   (exp)? true:false
 * */

//*******************************Arithmetic operator************************************/

// var x=5+2
// var x=5-2
// console.log(x);

//pre-increment ,post-increment
//pre-increment
//1-incement x=6   2-assign x=y=6
// var x=5
// var y=++x

// console.log("x: ",x);   //6
// console.log("y: ",y);   //6

//post-increment
//1-assign y=x   2-increment x=6
// var x=5
// var y=x++

// console.log("x: ",x);   //6
// console.log("y: ",y);   //5

//*******************************Assignment  operator************************************/

// var x=5
// var y=x
// //x+=2 //==> x=5+2
// x-=2  //3
// console.log(x);

//*******************************Comparsion  operator************************************/

//== , ===
//== value
// var x=10;
// var y="10"

// if(x==y){   //value
//     console.log("x=y");

// }else{
//     console.log("elseeeeeeeeeeeeeeeeeeeeeeee");

// }

// if(x===y){   //value , type
//     console.log("x=y");

// }else{
//     console.log("elseeeeeeeeeeeeeeeeeeeeeeee");

// }

//*******************************logical  operator************************************/

// var x=9;
// var y=20
// if(x>=10&&y>=20){
//     console.log("x>=10&&y>=20");

// }else{
//     console.log("elseeeeeeeeeeeeeeeeeeeeeeee");

// }

// if(x>=10||y>=20){
//     console.log("x>=10&&y>=20");

// }else{
//     console.log("elseeeeeeeeeeeeeeeeeeeeeeee");

// }
//*******************************ternary  operator************************************/

// var tem = 20;

// console.log(tem >= 30 ? "hot" : "cold");

//Coercion====================================
// + , -
// var x=10
// var y="20"
// console.log(x+y);  // 1020   ==> concat  string 1020
// console.log(x-y);  //-10 ==> 10-20=-10

//conditional statement============================================================================

// if(cond){

// }else if(cond){

// }else{

// }

// var x = 2;
// switch (x) {
//   case 1:
//     console.log("x=1");
//     break;
//   case 2:
//     console.log("x=2");
//     break;
//   case 5:
//     console.log("x=5");
//     break;

//   default:
//     console.log("defaultttttttttt");
// }

//loop statement============================================================================

// debugger;
// for(let i=0;i>=5;i++){   //logic error
//     console.log(i)
// }

//for
// for(let i=0;i<=5;i++){   //logic error
//     console.log(i)
// }

//while
// var i=0
// while(i<=5){
//     console.log(i);
//     i++
// }

//do { }while()
// var i=0
// do{
// console.log(i);
// i++
// }while(i<=5)

// for (let i = 0; i <= 5; i++) {
//   if (i == 3) {
//     break; //0,1,2,
//     // continue;    //0,1,2,4,5
//   }
//   //    console.log(i);
//   alert(i);
// }


//dialogue boxs===================================================

// alert("hello")
// var res=confirm("are you sure")

// if(res==true){
//     console.log("confirm");
    
// }else{
//     console.log("not confirm");

// }


// var userName=prompt("enter your name")
// console.log(userName);

// var age=prompt("enter your age")
// var ageNum=Number(age)
// console.log(age);


//built in func=====================================
// var x="10.20"
// var res=Number(x) 

// console.log(typeof res);  //10
// console.log(+x);  //
// console.log(parseInt(x));
// console.log(parseFloat(x));


//user -defined function=========================
//statement function
// function sum(num1,num2){
//     return num1+num2
// }
// // console.log(sum(2,3));

// var x=prompt("enter first number")
// var y=prompt("enter sec number")

// console.log(sum(Number(x),Number(y)));

