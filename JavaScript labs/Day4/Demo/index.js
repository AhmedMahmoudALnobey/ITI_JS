//DOM======================================================

// document.title="MEARN"
// document.write("hello")
// document.bgColor="red"

//Dealing Nodes==========================================
//Get
/**getElementById('idname')
 * getElementsByClassName('className')[index]   ===>[]
 * getElementsByName
 * getElementsByTagName
 */
// console.log(document.getElementById('h1_Body'));
// console.log(document.getElementsByClassName('h1_class')[0]);  //array
// console.log(document.getElementsByName('h1')[0]);  //array
// console.log(document.getElementsByTagName('h1')[0]);  //array

// console.log(document.querySelector('#h1_Body'));  //
// console.log(document.querySelector('.h1_class'));  //

//collections =========================================

// console.log(document.images);
// console.log(document.forms);

//Nodes Relations===========================================

// console.log(document.getElementById('div_ID').firstChild); //parent -child
// console.log(document.getElementById('div_ID').lastChild);
// console.log(document.getElementById('div_ID').firstChild.nextSibling.nextSibling); //siblings

// console.log(document.getElementById('div_ID').lastChild.previousSibling.previousSibling);

// console.log(document.getElementById('div_ID').children);  //[elements]
// console.log(document.getElementById('div_ID').childNodes); //[elements , #text]

//Delete=========================================================

// setTimeout(function(){
// document.getElementById('para1').remove()
// },2000)

//Add===========================================================

// var ele=document.getElementById('para1')

//style
//.style.prop="value"
// ele.style.backgroundColor="teal"
// ele.style.width="400px"
// ele.style.padding="40px"

//multi style
//style.cssText="propName:value"
// ele.style.cssText="background-color:teal;width:400px;padding:40px"
//setAttribute('','')
// ele.setAttribute('style','background-color:teal;width:400px;padding:40px')

//add img=======================================================
// document.getElementsByTagName('img')[0].src="./download.png"
// document.getElementsByTagName('img')[0].setAttribute('src','./download.png')

//Add content

// // ele.innerHTML="<h1>para element</h1>";

// ele.innerText="<h1>para element</h1>";
// ele.textContent="<h1>para element</h1>";

//textContent vs   innerText=======================================

// console.log(document.getElementById('div_ID').innerText);  //text
// console.log(document.getElementById('div_ID').textContent);    //content

//Create element====================================================

// var newEle=document.createElement('span')
// newEle.innerHTML="span..................."

// document.body.appendChild(newEle)

// document.getElementById('para1').before(newEle)
// document.getElementById('para1').after(newEle)

//Events=========================================================
//first way

// function sayhello(){
//     alert("hello")
// }

//sec way
// document.getElementById('eventBu').onclick=function(){
//     alert("hello")

// }

//third
// document.getElementById('eventBu').addEventListener('click',
//     function(){
//         alert("hello")
//     }
// )

// document.getElementById("eventBu").removeEventListener("click");

//Events Types================================================================
//Mouse Event

// var ele = document.getElementById("div_event");

// ele.onmouseover=function(eve){
//     console.log("onmouseover");

// }

// ele.onmouseout=function(eve){
//     console.log("onmouseover");
//     console.log(eve);

//     eve.target.style.backgroundColor="black"

// }

// ele.onmouseup=function(eve){
//     console.log("onmouseover");
//     console.log(eve);

//     eve.target.style.backgroundColor="black"

// }

//Keyboard Event

// var input = document.getElementsByName("name")[0];

// input.onkeydown=function(eve){
//         console.log("onkeydown");
//         // console.log(eve);

//         // eve.target.style.backgroundColor="black"

//     }

// input.onkeyup=function(eve){
//     console.log("onkeydown");
//     // console.log(eve);

//     // eve.target.style.backgroundColor="black"

// }

//form
//onsubmit
// var from = document.getElementById("form_Id");
// from.onsubmit = function (eve) {
//   eve.preventDefault();

//   // from.submit()
// };
