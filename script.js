let num=Math.ceil(Math.random()*100)
let tries=0;
let guess;

do{
    tries++;
    guess=window.prompt("Enter Your Guess (1 - 100):");
    guess=Number(guess.trim())

    if(isNaN(guess) || guess<=0 || guess>100){
        window.alert("Please Enter A Valid Number in the given range");
    }
    else if(guess<num){
        let diff=num-guess, magnitude;
        switch(true){
            case diff<6:
                magnitude='Slightly';
                break;
            case diff<10:
                magnitude='Little';
                break;
            default:
                magnitude='';
                break;
        }
        window.alert(`Your Guess Is ${magnitude} less`);
    }
    else if(guess>num){
        let diff=guess-num, magnitude;
        switch(true){
            case diff<6:
                magnitude='Slightly';
                break;
            case diff<10:
                magnitude='Little';
                break;
            default:
                magnitude='';
                break;
        }
        window.alert(`Your Guess Is ${magnitude} high`);
    }
    else{
        window.alert(`You Guessed The Answer Correctly in ${tries} Times.`)
    }
}while(guess!=num);