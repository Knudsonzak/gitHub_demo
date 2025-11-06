const prompt = require("prompt-sync")();

let Grocery_list = [ ];
let item = prompt("How many items are on your list: ");

for(let i = 0; i < item; i++){
    let items = prompt("enter an item: ");
    Grocery_list.push(items)
}

let quit = false;

function list(){
    console.log("Please select an option:");
    console.log("1. Add to list");
    console.log("2. Subtract from list");
    console.log("3. see list");
    console.log("4. search");
    console.log("5. Exit");
    let option = Number(prompt("Enter your choice: "));
    return option;
}

function add(){
    let search = prompt("What do you want to add: ");

    var resultIndex = Grocery_list.indexOf(search);

    if(resultIndex > -1){
        console.log("You already have this item");
    }
    else if (resultIndex <= -1 && search != "quit"){
        Grocery_list.push(search);
         console.log("item added");
    }
    
}
function sub(){
    let search = prompt("Remove an item: ");
    
    const idx = Grocery_list.findIndex(item => String(item).toLowerCase() === search.toLowerCase());
    if (idx === -1) {
        console.log("Item not found.");
    } else {
        const removed = Grocery_list.splice(idx, 1);
        console.log(`${removed[0]} removed from the list.`);
    }

}
function seeList(){
    for(var i = 0; i < Grocery_list.length; i++){
        var item = Grocery_list[i];
        console.log(`item ${i + 1}: ${item}` );
    }
}
function search(){
    let search = prompt("Search for an item: ").toLowerCase();
    
    var resultIndex = Grocery_list.indexOf(search);

    if(resultIndex > -1){
        console.log("found");
    }
    else if (resultIndex <= -1 && search != "quit"){
        console.log("not found");
    }
        

    
}


while(!quit){
    let option = list();
    
    switch(option){
        case 1:
            add(Grocery_list);
            break;

        case 2:
            sub(Grocery_list);
            break;

        case 3:
            seeList(Grocery_list);
            break;

        case 4:
            search(Grocery_list);
            break;
        case 5:
            quit = true;
    }
}

console.log("Done");

