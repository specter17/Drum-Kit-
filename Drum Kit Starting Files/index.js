var buttons = document.querySelectorAll(".drum");
var numberOfDrumButtons = buttons.length;

// for button click
for (var i = 0; i < numberOfDrumButtons; i++) {
  buttons[i].addEventListener("click", function() {
    var buttonInnerHtml = this.innerHTML;
    makeSound(buttonInnerHtml);

    buttonAnimation(buttonInnerHtml);
    
  }
  )};
 

 
  // for button press
  document.addEventListener("keypress" , function(event){
    makeSound(event.key);
    buttonAnimation(event.key);
});


function makeSound(key){
 switch (key){
        case "w" :
            var crash = new Audio("./sounds/crash.mp3");                                
            crash.play();
            break;
        case "a" :
            var kick_bass = new Audio("./sounds/kick-bass.mp3");          
            kick_bass.play();
            break;
        case "s" :
            var snare = new Audio("./sounds/snare.mp3");
            snare.play();
            break;
        case "d" :
            var tom1 = new Audio("./sounds/tom-1.mp3");
            tom1.play();
            break;
        case "j" :
            var tom2 = new Audio("./sounds/tom-2.mp3");
            tom2.play();
            break;
        case "k" :
            var tom3 = new Audio("./sounds/tom-3.mp3");
            tom3.play();
            break;
        case "l" :
            var tom4 = new Audio("./sounds/tom-4.mp3");
            tom4.play();
            break;
        default: console.innerHTML(buttonInnerHtml )
}
}
 
function buttonAnimation(currentKey){
       var activeButton = document.querySelector("." + currentKey);
       activeButton.classList.add("pressed");
       setTimeout(function() {
    activeButton.classList.remove("pressed");
}, 100);
}



//  <button class="w drum">w</button>
//     <button class="a drum">a</button>
//     <button class="s drum">s</button>
//     <button class="d drum">d</button>
//     <button class="j drum">j</button>
//     <button class="k drum">k</button>
//     // <button class="l drum">l</button>