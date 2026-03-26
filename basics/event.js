document.getElementById("demo").onclick = function() {alert("Hello World!")};

document.getElementById('owl').addEventListener('click', function(e) {
  alert('Owl clicked!')
  e.stopPropagation();// yeh bubble hoke upar aur nhi jayega
},false);
  //type,timestamp, deafultPrevented
  //target, toElement,currentTarget,srcElement
  //clentX,clientY,screenX,screenY,pageX,pageY
  //altkey,ctrlKey,shiftKey,metaKey,button,shiftkey,keycode
  //event bubbling and capturing
  
document.getElementById('google').addEventListener('click', function(e) {
  console.log("google clicked");
  e.preventDefault();// ye default action ko rokta hai
},false);
document.querySelector('#images').addEventListener('click', function(e) {
  console.log(e.target);
})