//JSON=====================================================================

//literal object
//client side
//send to server  ==> JSON
// let obj={
//     //key : value
//     name :"ali",
//     age:20,
//     isActive:true,
//     address:{
//         street:"123",
//         city:"sohag"

//     },
//     arr:['js','css']
// }

// console.log(obj.name);
// console.log(obj.address.city);
// console.log(obj.arr[1]);
// //object to json
// var res=JSON.stringify(obj)
// console.log(res);

//JSON ==>JavaScript Object Notation============================================

//database  ==> JSON
// " '' " //"key":value
//from server side to client  ===>JSON tO obj
// let jsonObj='{  "name":"ali",\
//  "age":20,\
//     "isActive":true\
// }'
// //json to object
// var res2=JSON.parse(jsonObj)
// console.log(res2);
// console.log(jsonObj.name);

//Call Api==============================================================================
//url , method
//json
//AJAX=================================================================================

//Asynchronous  vs synchronous

//synchronous
// console.log(1);
// console.log(2);
// // alert("hello")

// //Asynchronous

// //web api   ==> fifo  ==>event loop

// setTimeout(function(){
//     console.log("hello");

// },2000)

// setTimeout(function(){
//     console.log("hello4");

// },4000)

// console.log(3);

//AJAX=====================================================================

// //1-create object xmlhttpreq

// var xhr=new XMLHttpRequest()

// //2-send req
// xhr.open("GET","https://jsonplaceholder.typicode.com/todos",true)
// // xhr.oprn("GET","/db.json.",true)

// //3-event
// xhr.onreadystatechange=function(){
//     if(xhr.readyState==4&&xhr.status==200){
//         var res=xhr.response
//         console.log(res);

//         // var resObj=JSON.parse(res)
//         // console.log(resObj);

//     }
// }

// //4-send

// xhr.send()

//url   ==> https://jsonplaceholder.typicode.com/todos

//GET
function getData() {
  //step1:create object from XMLHttpRequest
  var xhr = new XMLHttpRequest();
  //step2 : open (method , url ,Async=true)
  //step2 : open (method , url ,sync=false)
  xhr.open("GET", "https://jsonplaceholder.typicode.com/todos", true);

  //step3:event
  xhr.onreadystatechange = function () {
    //0
    if (xhr.readyState == 4 && xhr.status == 200) {
      var res = xhr.response;

      var resObj = JSON.parse(res); //[{},{}]
      var div = document.getElementById("data");

      for (const element of resObj) {
        div.innerHTML += "<p><strong>Title:</strong>" + element.title + "</p>";
      }
      console.log(resObj);
    }
  };
  //step4:send()
  xhr.send();
}
//GET BY ID
function getDataById() {
  var inputValue = document.getElementById("input_id").value;
  var xhr = new XMLHttpRequest();
  //?key=value===>query string
  // /id ===>params
  xhr.open("GET", "https://jsonplaceholder.typicode.com/todos/" + inputValue);

  xhr.onreadystatechange = function () {
    if (xhr.readyState == 4 && xhr.status == 200) {
      var res = xhr.response;
      var resObj = JSON.parse(res); //{ }
      console.log(resObj);
      var div = document.getElementById("data_det");
      div.innerHTML = "<p>" + resObj.title + "</p>";
    }
  };
  xhr.send();
}
//POST
function postData() {
  var xhr = new XMLHttpRequest();
  xhr.open("POST", "https://jsonplaceholder.typicode.com/todos");
  xhr.onreadystatechange = function () {
    console.log(xhr.status); //201 200 2002
    if (xhr.readyState == 4 && xhr.status == 201) {
      var res = xhr.response;
      console.log(res);
    }
  };

  var strObj = JSON.stringify({
    userId: 1,
    title: "postttttttttttttttttt",
    completed: true,
  });

  xhr.setRequestHeader("Content-type", "application/json"); //==>
  //send obj in body
  xhr.send(strObj);
}

//methods
//GET
//POST
//PUT
//PATCH
//DELETE

//body==>
//headers

//Web storage ===============================================================

//cookies
//document.cookie="key=value;expires=date"

var date = new Date();
date.setDate(date.getDate() + 10);

document.cookie = "name=ali;expires=" + date;

//localstorage=============================================
//setItem
// localStorage.setItem("key","value")
// localStorage.setItem("name","ali")
// localStorage.key=value
// localStorage.password=123

//getItem
// localStorage.getItem("key")
// var res=localStorage.getItem("name")
// console.log(res);

//removeItem
// localStorage.removeItem("key")
// localStorage.removeItem("name")

//sessionstorage =================================================

// sessionStorage.setItem("name","ali")

// sessionStorage.getItem("name")

// sessionStorage.removeItem("name")

function sendToLocal() {
  var inputValuName = document.getElementById("nameInput").value;
  console.log(inputValuName);
  localStorage.setItem("name", inputValuName);
}
