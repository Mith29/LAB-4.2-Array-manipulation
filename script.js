//Task 1 
//Task1.1.-----
let shoppingList = []; //created an empty array..
//Task1.2.-------
let inputItem = document.getElementById('dataInput')
let addButton = document.getElementById('addButton')
let list = document.getElementById('list')
let removebutton = document.getElementById('removeItemButton');
let search = document.getElementById('searchButton');
//adding click event to the add button...
addButton.addEventListener('click',function(){
    addItem();
    createList();
})
// adding the entered item to the array...
function addItem() {
// -----Task2.1-----------
//Checking whether the item exists already...
    let item = inputItem.value;
      if (item === "") {
    alert("Please enter an item");
    return;
  }
    for (let i = 0; i < shoppingList.length; i++){
    if(item === shoppingList[i]){
        alert("Item already added");
        return;
    }
}
    shoppingList.push(item);
    inputItem.value ='';
}
//creating a list usign the array..
function createList(){
    list.innerHTML='';
    for (let index = 0; index < shoppingList.length; index++) {
      let listItem= document.createElement('li');
      listItem.innerText= shoppingList[index];
      list.appendChild(listItem);
       }
          displayList(shoppingList[i]);

        }


//TASK-1.3-------
//click event for remove button..
removebutton.addEventListener('click',function(){
    removeLastItem();
    createList();
})
function removeLastItem(){
shoppingList.pop(); //removes the last item

}


//Task-1.4--------
 function displayList(shoppingList) {
  
    for (let i = 0; i < shoppingList.length; i++){
        console.log(shoppingList[i]);  
   }

}

// -----Task-2.2-------------
//click event for search button.
search.addEventListener('click',function(){
    let searchTerm = prompt("Enter item to search the list:");
     if (searchTerm === null || searchTerm.trim() === "") {
    alert("Enter valid input");
    return;
  }
 let results = filterItems(searchTerm);
alert(results);

});
// filter function to search the item...
function filterItems(searchTerm) {
    return shoppingList.filter(item => 
        item.toLowerCase().includes(searchTerm.toLowerCase())
    );
}

