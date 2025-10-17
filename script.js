const x = document.querySelector(".btn");
const y = document.querySelector(".alert");
const z = document.querySelector(".x");


function go(){
    y.style.visibility = 'visible';
    //animation that the the y will experince
}
function goo(){
    y.style.visibility = 'hidden';
}
// e is an event object that contains hundred of infromation about the event 
// for exmple e.target is the element that trigger the event
//for exmple : e.currenttarget is the element that have an eventlistener and make a specific rxrcution
//key point : i was confusing the e.target and the e3.current.target
//in fact first it seems to be illogical how actually the element that click i was thinking hat you add a event listener
// to an element it become specfically atuuned to that signal and have only response to it 
// so logically the element that will trigger the event is the event that i detected this event
//but yeah this is not true actually when you trigger an event prpagation happen 
//so the eventlisteners in above the element that is triggered will detect the event and then 
//also give respone despite that they have not detect their signal
//key point : the e.target is the first etincelle that will to fire that propagate
//and this fire will activate the sensors which lead to a response
//compression:e.target : is the first fire point
//event.listeners: the sensors that will detect the fire:========>>> you can notice frm here that a sensor is activated from two things : first, it is own signal second, any fire .which we can say actually : the sensor is acti
//"does there difffernt types of fire so a fire that is cuased by a specific type of signal will lead to sepcfic type of fire that will activate only the sneors that detect the same type of signal?"
//event.listeners:sensors
//
function gooo(e){
    if (!y.contains(e.target) && e.target !== x){
    
        y.style.visibility = 'hidden';
    }
}

//another confusion that i was making as a result my assumption
//that the element that i put in it senor should make a response only when it detectthe signal from same element
// the element will make its response only if it detects its signal
// and i know that thge element e is the event object 
//and i find it very weird how if i click on the element (give it its signal) an event object willl be created and will be dilered to the function inside
// the sneor itself to response .but actually  because
//the event object itself is not something just for this elemnt 
// it is a whole process of propagatoin that will not only activates this sensors but
//also other sensors above in the hiercarchy it is like a fire 


//now the third was window.addEventListener('click',gooo());
//which is wrong if you take a function() if youthese parthesis you literally tell js to 
//to this function and execute it it then return a value which will be transmitted to the addeventlistner
//but we want to to make a callback of this function to execute a task
x.addEventListener("click",go);
z.addEventListener("click",goo);
window.addEventListener('click',gooo);


//event =fire propagation
//e.target=first point of fire
//eventlistener=senors
//click..=signal
//callbackfunction=response
