

function connect() {

    var searchTerm = document.getElementById("searchBox").value;

    var url = `https://www.themealdb.com/api/json/v1/1/search.php?s=${searchTerm}`;

    fetch(url)
    .then(res => res.json())
    .then(data => {
        display(data);
    });

}

function display(data) {

    var oldContent = document.getElementById("displayArea");

    oldContent.textContent = "";

    if (data.meals) {

        for (var i = 1; i <= data.meals.length && i <= 5; i++) {

            var newDiv = document.createElement("div");

            newDiv.classList.add("innerStyle");

            newDiv.innerHTML = `
            <img src="${data.meals[i-1].strMealThumb}">

            <p class="meal-name">
            Meal Title: <b>${data.meals[i-1].strMeal}</b>
            </p>
            `;

            oldContent.appendChild(newDiv);

        }

    }

    else {

        oldContent.textContent = "No Meals Found";

    }

}
