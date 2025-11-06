const prompt = require("prompt-sync")();

let Grocery_list = [ ];
let item = prompt("How many items are on your list: ");

for(let i = 0; i < item; i++){
    let items = prompt("enter an item: ");
    Grocery_list.push(items)
}

let quit = false;




while(!quit){

    let search = prompt("Search for an item: ").toLowerCase();
    
    var resultIndex = Grocery_list.indexOf(search);

    if(resultIndex > -1){
        console.log("found");
    }
    else if (resultIndex <= -1 && search != "quit"){
        console.log("not found");
    }
    
    if(search === "quit"){
        quit = true;
    }
}

console.log("Done");

