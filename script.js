/* function HousKeeper (yearsOfExperience, name, cleaningRepertoire){
    this.yearsOfExperience = yearsOfExperience;
    this.name = name;
    this.cleaningRepertoire = cleaningRepertoire;
    this.clean = function(){
        console.log("Hiiiii SHAHED");
    }

}

let housKeeper1 = new HousKeeper(12, "Abd", ["aa", "dd", "ss"]);
console.log(housKeeper1.name);
console.log(housKeeper1.yearsOfExperience);
console.log(housKeeper1.cleaningRepertoire);
housKeeper1.clean(); */






function makeSound(key){
    switch (key){
        case "w":
            var audio = new Audio('audio/mixkit-aggressive-beast-roar-13.mp3');
            audio.play();
            break;
        case "a":
            var audio = new Audio('audio/mixkit-arcade-retro-game-over-213.mp3');
            audio.play();
            break;
        case "s":
            var audio = new Audio('audio/mixkit-cartoon-toy-whistle-616.mp3');
            audio.play();
            break;
        case "d":
            var audio = new Audio('audio/mixkit-dog-barking-twice-1.mp3');
            audio.play();
            break;
        case "j":
            var audio = new Audio('audio/mixkit-fast-small-sweep-transition-166.mp3');
            audio.play();
            break;
        case "k":
            var audio = new Audio('audio/mixkit-female-astonished-gasp-964.mp3');
            audio.play();
            break;
        case "l":
            var audio = new Audio('audio/mixkit-retro-game-notification-212.mp3');
            audio.play();
            break;
        default:
            alert("the key you pressed: "+ key.toUpperCase());
    };
};


for(let i = 0; i < document.querySelectorAll(".drum").length; i++){
    document.querySelectorAll(".drum")[i].addEventListener("click", function(){

        let buttonInnerHtml = this.innerHTML;
        makeSound(buttonInnerHtml);


/*         if(document.querySelectorAll(".drum")[i].innerHTML === "w"){
            var audio = new Audio('audio/mixkit-aggressive-beast-roar-13.mp3');
            audio.play();
        }
        else if (document.querySelectorAll(".drum")[i].innerHTML === "a"){
            var audio = new Audio('audio/mixkit-arcade-retro-game-over-213.mp3');
            audio.play();
        }
        else if (document.querySelectorAll(".drum")[i].innerHTML === "s"){
            var audio = new Audio('audio/mixkit-cartoon-toy-whistle-616.mp3');
            audio.play();
        }
        else if (document.querySelectorAll(".drum")[i].innerHTML === "d"){
            var audio = new Audio('audio/mixkit-dog-barking-twice-1.mp3');
            audio.play();
        }
        else if (document.querySelectorAll(".drum")[i].innerHTML === "j"){
            var audio = new Audio('audio/mixkit-fast-small-sweep-transition-166.mp3');
            audio.play();
        }
        else if (document.querySelectorAll(".drum")[i].innerHTML === "k"){
            var audio = new Audio('audio/mixkit-female-astonished-gasp-964.mp3');
            audio.play();
        }
        else if (document.querySelectorAll(".drum")[i].innerHTML === "l"){
            var audio = new Audio('audio/mixkit-retro-game-notification-212.mp3');
            audio.play();
        } */

/*         if(this.innerHTML === "w"){
            var audio = new Audio('audio/mixkit-aggressive-beast-roar-13.mp3');
            audio.play();
        }
        else if(this.innerHTML === "a"){
            var audio = new Audio('audio/mixkit-arcade-retro-game-over-213.mp3');
            audio.play();
        }
        else if(this.innerHTML === "s"){
            var audio = new Audio('audio/mixkit-cartoon-toy-whistle-616.mp3');
            audio.play();
        }
        else if(this.innerHTML === "d"){
            var audio = new Audio('audio/mixkit-dog-barking-twice-1.mp3');
            audio.play();
        }
        else if(this.innerHTML === "j"){
            var audio = new Audio('audio/mixkit-fast-small-sweep-transition-166.mp3');
            audio.play();
        }
        else if(this.innerHTML === "k"){
            var audio = new Audio('audio/mixkit-female-astonished-gasp-964.mp3');
            audio.play();
        }
        else if(this.innerHTML === "l"){
            var audio = new Audio('audio/mixkit-retro-game-notification-212.mp3');
            audio.play();
        }*/
    });
};

/* document.addEventListener("keydown", (event) => {
    switch (event.key){
        case "w":
            var audio = new Audio('audio/mixkit-aggressive-beast-roar-13.mp3');
            audio.play();
            break;
        case "a":
            var audio = new Audio('audio/mixkit-arcade-retro-game-over-213.mp3');
            audio.play();
            break;
        case "s":
            var audio = new Audio('audio/mixkit-cartoon-toy-whistle-616.mp3');
            audio.play();
            break;
        case "d":
            var audio = new Audio('audio/mixkit-dog-barking-twice-1.mp3');
            audio.play();
            break;
        case "j":
            var audio = new Audio('audio/mixkit-fast-small-sweep-transition-166.mp3');
            audio.play();
            break;
        case "k":
            var audio = new Audio('audio/mixkit-female-astonished-gasp-964.mp3');
            audio.play();
            break;
        case "l":
            var audio = new Audio('audio/mixkit-retro-game-notification-212.mp3');
            audio.play();
            break;
        default:
            alert("the key you pressed: "+ event.key);

    };
}); */

document.addEventListener("keydown", function(event){
    makeSound(event.key);
    buttonAnimation(event.key);
});

function buttonAnimation(currentKey){
    let activeButton = document.querySelector("."+currentKey);
    activeButton.classList.add("drumClick");

    setTimeout(function(){
        activeButton.classList.remove("drumClick");
    },100);
};
