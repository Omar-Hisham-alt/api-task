let recipes;
let searchInput = document.getElementById('recipeSearch');

getMeals('chicken')

function getMeals(mealName) {
    let myHttp = new XMLHttpRequest;

    myHttp.open('get', `https://forkify-api.herokuapp.com/api/search?q=${mealName}`);

    myHttp.send();

    myHttp.responseType = 'json';

    myHttp.addEventListener('load', function () {
        if (myHttp.status >= 200 && myHttp.status < 300) {
            document.querySelector('.alert').classList.add('d-none')
            recipes = myHttp.response.recipes;
            display();
        }
        else {
            let errorMsg = myHttp.response.error;
            document.querySelector('.alert').classList.remove('d-none')
            document.querySelector('.alert').innerHTML = errorMsg;
        }
    })
}

function display() {
    let box = '';

    for (let i = 0; i < recipes.length; i++) {
        box += `
                <div class="myCard col-md-3">
                    <div class="inner shadow-lg rounded-3 overflow-hidden">
                        <img class="w-100" src="${recipes[i].image_url}" alt="${recipes[i].title}">
                        <h3 class="p-3">${recipes[i].title.split(' ', 2).join(' ')}</h3>
                    </div>
                </div>
        `
    }

    document.getElementById('myRecipes').innerHTML = box;
}

searchInput.addEventListener('input', function () {
    let mealName = searchInput.value;
    getMeals(mealName);
})