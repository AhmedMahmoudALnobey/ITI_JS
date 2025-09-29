//BOM===================================================

// console.log(window.innerHeight);
// console.log(innerHeight);

// console.log(this);  //window

// console.log("innerWidth :",innerWidth);
// console.log("innerHeight :",innerHeight);

// console.log("outerWidth :",outerWidth);
// console.log("outerHeight :",outerHeight);

// console.log("screenX -left :",screenX);
// console.log("screenY -top :",screenY);

// console.log("scrollX :",scrollX);
// console.log("scrollY :",scrollY);

//BOM methods=========================================
// alert("")

//open('url','_blank',"propName=value,")

// var win;
// function openNewWindow(){
//    win=window.open('','_blank','screenX=100,screenY=200,width=150,height=150')
//   // window.document.write("hello")
//   win.document.write("hello")
// }

// //close()
// function closeNewWindow(){
//     win.close()
// }

// function redColor(){
//     win.document.body.style.backgroundColor="red"
//     win.focus()
// }

// function blueColor(){
//     win.document.body.style.backgroundColor="blue"
//     win.focus()

// }

// function moveWindow(){
//     // win.moveBy(100,200)    0 0   100 200  200 400
//     win.moveTo(200,300)       // 0 0 200 300
//     win.focus()

// }
 //ASync
//var time= setTimeout(
//     function(){
//         console.log("hello");
//     }
//     ,2000)   ms

// clearTimeout(time)
// var count = 5;

// var interv = setInterval(function () {
//   // console.log("hello");
//   console.log("count: ", count);
//   count++;

//   if (count == 10) {
//     console.log("end");
//     clearInterval(interv);
//   }
// }, 1000);


//screen=====================================

// console.log(screen.availHeight);
// console.log(screen.height);

//navigator===================================================
// console.log(navigator.appName);
//console.log(navigator.geolocation);  //html5


//location==========================================

// console.log(location);

// console.log(location.href);  //url
// console.log(location.search);  //?name=ahmed

// console.log(location.hash);    //#name




// function goToLocationAssign(){
//     location.assign("https://www.amazon.eg/") // save history
// }
 

// function goToLocationreplace(){
//     location.replace("https://www.amazon.eg/") //
// }


//reload===========================================

// function reload(){
//     location.reload()
// }


//history =========================================================
// console.log(history);

// console.log(history.forward());
// console.log(history.back());

// function next(){
// history.forward()   //next
// }

// function prev(){
//  history.back()   //
// }
    
//