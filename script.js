(function() {
  //TODO
})();
let ex1_button = document.getElementById("ex1_button");
let ex1_content = document.getElementById("ex1_content");

let ex2_text = document.getElementById("ex2_text");
let ex2_counter = document.getElementById("ex2_counter");
let ex3_element = document.getElementById("ex3_element");
let ex3_one = document.getElementById("ex3_one");
let ex3_two = document.getElementById("ex3_two"); 
let ex4_button = document.getElementById("ex4_button");
let ex6_animate_button = document.getElementById("ex6_animate_button");
let ex6_button = document.getElementById("ex6_button");
let timerRunning = false;
let timerHandle;
ex1_button.addEventListener("click", () => {
  ex1_content.innerText = "";
  for (let i = 0; i < 9; i++) {
    ex1_content.innerText += `${i},`;
  }
  ex1_content.innerText += "9";
});

function displayTextInEx2Content(text)
{
  let ex2_content = document.getElementById("ex2_content");
  ex2_content.textContent = text;
}

ex2_text.addEventListener("input",()=>{
   const numberRegex = /[0-9]/i;
   const letterRegex = /\p{L}/u;
   const specialCharRegex = /[^\p{L}\p{N}\s]/u;
  ex2_counter.textContent = `Wpisano ${ex2_text.value.length} znaków`;
  if(ex2_text.value.length!=9)
  {
    console.log(ex2_text.value);
    displayTextInEx2Content("Długość numeru musi być równa 9");
    return;
  }
  
  if(letterRegex.test(ex2_text.value))
  {
    displayTextInEx2Content("Numer nie może zawierać liter")
     return;
  }
  
  if(specialCharRegex.test(ex2_text.value))
  {
    displayTextInEx2Content("Numer nie może zawierać znaków specjalnych");
     return;
  }
 
  if(ex2_text.value.length==9 && numberRegex.test(ex2_text.value))
  {
    displayTextInEx2Content("Numer jest poprawny");
     return;
  }
})

ex3_element.addEventListener("dragstart",(event)=>{
  event.dataTransfer.setData("draggedElemId",event.target.id);
})


function dragOverListener(event)
{
  event.preventDefault();
}
function dropListener(event)
{
  event.preventDefault();
  event.target.appendChild(document.getElementById(event.dataTransfer.getData("draggedElemId")));
}

ex3_two.addEventListener("drop",dropListener);
ex3_two.addEventListener("dragover",dragOverListener );
ex3_one.addEventListener("drop",dropListener);
ex3_one.addEventListener("dragover",dragOverListener );

ex6_animate_button.addEventListener("click",()=>{
  console.log("ANIMUJE!")
  let element = document.getElementById("ex6_element");
  let parent = element.parentElement;

  let distance = parent.clientWidth - element.clientWidth;
  element.style.left = distance+"px";

  setTimeout(()=>{
    element.style.left = "0px";
  },2000);
});

ex4_button.addEventListener("click",()=>{

  document.body.style.backgroundColor = `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`;
})

ex6_button.addEventListener("click",()=>{
  let content = document.getElementById("ex6_content");
  if(timerRunning)
  {
    clearInterval(timerHandle);
    
  }
  else
  {
    content.textContent=0;
  timerHandle = setInterval(()=>{
    content.textContent = (content.textContent*1)+1;
  },1000);
  }
  timerRunning = !timerRunning;
});