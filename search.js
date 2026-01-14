document.querySelector('.search-btn').addEventListener('click', function(event) {
    event.preventDefault(); // Prevent the form from submitting
    const query = document.getElementById('search').value.toLowerCase();
    search(query);
});

function search(query) {
    const recipes = document.querySelectorAll('.part1');
    recipes.forEach(recipe => {
        const title = recipe.querySelector('h4').textContent.toLowerCase();
        if (title.includes(query)) {
            recipe.style.display = 'block';
        } else {
            recipe.style.display = 'none';
        }
    });
}
