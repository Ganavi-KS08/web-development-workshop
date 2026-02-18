//If=else statement
let age=18;
 // age=15;
if(age>=18){
    console.log("You are an adult.");
}else
{
    console.log("You are a minor.")
}

//If-else  else-if statement
let time=14;
 //time=21;
if(time<12)
{
    console.log("Good Morning!");
}else if(time<18)
    {
        console.log("Good afternoon");
    }
    else{
        console.log("Good evening");
    }


    let number=7;
    // number=8;
    let result=(number % 2===0)?"Even":"Odd";
    console.log(result);

let fruit="apple";
switch(fruit){
    case "apple":
        console.log("You chose an apple");
        break;
    case "banana":
        console.log("You chose a banana.");
        break;
    default:
        console.log("You chose something else");
        break;
}