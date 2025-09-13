const initialItems = [
    {id:1,name:'Apple'},
    {id:2,name:'Banana'},
    {id:3,name:'Orange'},
    {id:4,name:'Mango'},
    {id:5,name:'Pineapple'},
    {id:6,name:'Grape'},
];
//Initialize localStorage
function initializeLocalStorage(){
if(!localStorage.getItem('items')){
    localStorage.setItem('items',JSON.stringify(initialItems));
}
}
//Get items from localStorage
function getItems(){
    return JSON.parse(localStorage.getItem('items')) || [];
}
//Display results
function displayResults(items){
    const resultContainer = document.getElementById('results');
    resultContainer.innerHTML = "";

    if(items.length === 0){
        resultContainer.innerHTML = '<p class = "no-result">No results found.</p>';
        return;
    }
    items.forEach(item => {
        const resultItem = document.createElement('div');
        resultItem.className = 'result-item';
        resultItem.textContent = item.name;
        resultContainer.appendChild(resultItem);
    });
}
//Filter items based on search input
function filterItems(query){
    const items = getItems();
    return items.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
    );
}
//Handle search input
function handleSearch(){
    const searchInput = document.getElementById('search-input');
    searchInput.addEventListener('input', ()=>{
        const query = searchInput.value.trim();
        const filteredItems = filterItems(query);
        displayResults(filteredItems)
    });
}
//Initialize the app
function init(){
    initializeLocalStorage();
    displayResults(getItems());
    handleSearch();
}
//Run the app
document.addEventListener('DOMContentLoaded',init);