let max=prompt(" Enter the max No:  ");
let random=Math.floor(Math.random()*max)+1;
let guess=prompt(" guess your no:  ")
while(true){
    if(guess=="quit"){
        console.log("quit yhe game");
        break;

    }
    if(guess==random){
        console.log(" Yes you are right! congrats random number was ",random);
        break;
    }
    else if( guess<random){
      guess=  prompt(" Hints: your no was small , pz try agian!");
    }
    else{
        console.log(" Hints: your no was large , pz try agian!");
    }
}