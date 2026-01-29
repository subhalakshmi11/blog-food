// Sample Recipe Data
const sampleRecipes = [
    {
        id: 1,
        name: "Classic Pancakes",
        category: "breakfast",
        time: 20,
        servings: 4,
        image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?w=500&h=300&fit=crop",
        ingredients: [
            "2 cups all-purpose flour",
            "2 tablespoons sugar",
            "2 teaspoons baking powder",
            "1 teaspoon salt",
            "2 eggs",
            "1.5 cups milk",
            "2 tablespoons melted butter"
        ],
        instructions: "1. Mix dry ingredients in a large bowl.\n2. Whisk eggs, milk, and melted butter in another bowl.\n3. Combine wet and dry ingredients until just mixed.\n4. Heat a griddle over medium heat.\n5. Pour 1/4 cup batter for each pancake.\n6. Cook until bubbles form, then flip.\n7. Cook until golden brown on both sides.\n8. Serve hot with maple syrup and butter."
    },
    {
        id: 2,
        name: "Chicken Caesar Salad",
        category: "lunch",
        time: 25,
        servings: 2,
        image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=500&h=300&fit=crop",
        ingredients: [
            "2 chicken breasts",
            "1 romaine lettuce head",
            "1/2 cup Caesar dressing",
            "1/2 cup parmesan cheese",
            "1 cup croutons",
            "2 tablespoons olive oil",
            "Salt and pepper to taste"
        ],
        instructions: "1. Season chicken with salt and pepper.\n2. Heat olive oil in a pan over medium-high heat.\n3. Cook chicken for 6-7 minutes per side until golden.\n4. Let chicken rest, then slice.\n5. Tear lettuce into bite-sized pieces.\n6. Toss lettuce with Caesar dressing.\n7. Top with sliced chicken, parmesan, and croutons.\n8. Serve immediately."
    },
    {
        id: 3,
        name: "Spaghetti Carbonara",
        category: "dinner",
        time: 30,
        servings: 4,
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&h=300&fit=crop",
        ingredients: [
            "400g spaghetti",
            "200g pancetta or bacon",
            "4 eggs",
            "100g parmesan cheese, grated",
            "Black pepper",
            "Salt",
            "2 cloves garlic"
        ],
        instructions: "1. Cook spaghetti in salted boiling water until al dente.\n2. Meanwhile, cook pancetta in a large pan until crispy.\n3. Beat eggs with grated parmesan and black pepper.\n4. Drain pasta, reserving 1 cup pasta water.\n5. Add pasta to pan with pancetta.\n6. Remove from heat and add egg mixture quickly.\n7. Toss vigorously, adding pasta water to create creamy sauce.\n8. Serve immediately with extra parmesan."
    },
    {
        id: 4,
        name: "Chocolate Lava Cake",
        category: "dessert",
        time: 25,
        servings: 4,
        image: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&h=300&fit=crop",
        ingredients: [
            "200g dark chocolate",
            "100g butter",
            "2 eggs",
            "2 egg yolks",
            "1/4 cup sugar",
            "2 tablespoons flour",
            "Butter for greasing",
            "Cocoa powder for dusting"
        ],
        instructions: "1. Preheat oven to 425°F (220°C).\n2. Melt chocolate and butter together.\n3. Beat eggs, egg yolks, and sugar until thick.\n4. Fold in chocolate mixture and flour.\n5. Grease ramekins and dust with cocoa powder.\n6. Pour batter into ramekins.\n7. Bake for 12-14 minutes.\n8. Let cool for 1 minute, then invert onto plates.\n9. Serve immediately with ice cream."
    },
    {
        id: 5,
        name: "Avocado Toast",
        category: "breakfast",
        time: 10,
        servings: 2,
        image: "https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?w=500&h=300&fit=crop",
        ingredients: [
            "4 slices whole grain bread",
            "2 ripe avocados",
            "1 lemon",
            "2 eggs (optional)",
            "Cherry tomatoes",
            "Red pepper flakes",
            "Salt and pepper"
        ],
        instructions: "1. Toast bread until golden and crispy.\n2. Mash avocados with lemon juice, salt, and pepper.\n3. Spread avocado mixture on toast.\n4. If using eggs, fry or poach them.\n5. Top toast with eggs and cherry tomatoes.\n6. Sprinkle with red pepper flakes.\n7. Season with additional salt and pepper.\n8. Serve immediately."
    },
    {
        id: 6,
        name: "Vegetable Stir Fry",
        category: "dinner",
        time: 20,
        servings: 3,
        image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500&h=300&fit=crop",
        ingredients: [
            "2 cups mixed vegetables",
            "2 tablespoons soy sauce",
            "1 tablespoon sesame oil",
            "2 cloves garlic, minced",
            "1 inch ginger, grated",
            "2 tablespoons vegetable oil",
            "Sesame seeds for garnish"
        ],
        instructions: "1. Heat oil in a wok or large pan over high heat.\n2. Add garlic and ginger, stir for 30 seconds.\n3. Add vegetables and stir-fry for 5-7 minutes.\n4. Add soy sauce and sesame oil.\n5. Toss everything together.\n6. Cook for another 2 minutes.\n7. Garnish with sesame seeds.\n8. Serve hot over rice."
    },
    {
        id: 7,
        name: "Energy Balls",
        category: "snacks",
        time: 15,
        servings: 12,
        image: "https://images.unsplash.com/photo-1590301157902-4d505b7b6c0e?w=500&h=300&fit=crop",
        ingredients: [
            "1 cup oats",
            "1/2 cup peanut butter",
            "1/3 cup honey",
            "1/2 cup chocolate chips",
            "1/2 cup ground flaxseed",
            "1 teaspoon vanilla extract"
        ],
        instructions: "1. Mix all ingredients in a large bowl.\n2. Stir until well combined.\n3. Refrigerate for 30 minutes.\n4. Roll mixture into 1-inch balls.\n5. Store in an airtight container.\n6. Refrigerate for up to 1 week.\n7. Enjoy as a healthy snack."
    },
    {
        id: 8,
        name: "Berry Smoothie Bowl",
        category: "breakfast",
        time: 10,
        servings: 2,
        image: "https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500&h=300&fit=crop",
        ingredients: [
            "2 cups frozen mixed berries",
            "1 banana",
            "1/2 cup yogurt",
            "1/4 cup milk",
            "Granola for topping",
            "Fresh fruits for topping",
            "Honey (optional)"
        ],
        instructions: "1. Blend frozen berries, banana, yogurt, and milk until smooth.\n2. Pour into bowls.\n3. Top with granola and fresh fruits.\n4. Drizzle with honey if desired.\n5. Serve immediately."
    }
];

// Initialize recipes from localStorage or use sample data
let recipes = JSON.parse(localStorage.getItem('recipes')) || sampleRecipes;
let currentFilter = 'all';

// DOM Elements
const recipesGrid = document.getElementById('recipesGrid');
const addRecipeBtn = document.getElementById('addRecipeBtn');
const addRecipeModal = document.getElementById('addRecipeModal');
const closeModal = document.getElementById('closeModal');
const recipeForm = document.getElementById('recipeForm');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const recipeDetailModal = document.getElementById('recipeDetailModal');
const closeDetailModal = document.getElementById('closeDetailModal');

// Display recipes
function displayRecipes(recipesToDisplay) {
    recipesGrid.innerHTML = '';
    
    if (recipesToDisplay.length === 0) {
        recipesGrid.innerHTML = '<p style="text-align: center; grid-column: 1/-1; font-size: 1.2rem; color: var(--gray); padding: 40px;">No recipes found. Try a different search or filter.</p>';
        return;
    }
    
    recipesToDisplay.forEach((recipe, index) => {
        const recipeCard = document.createElement('div');
        recipeCard.className = 'recipe-card';
        recipeCard.style.animationDelay = `${index * 0.1}s`;
        
        recipeCard.innerHTML = `
            <div class="recipe-image-container">
                <img src="${recipe.image}" alt="${recipe.name}" class="recipe-image" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=300&fit=crop'">
                <span class="recipe-category-badge">${recipe.category}</span>
            </div>
            <div class="recipe-content">
                <h3 class="recipe-title">${recipe.name}</h3>
                <div class="recipe-meta">
                    <span>${recipe.time} min</span>
                    <span>${recipe.servings} servings</span>
                </div>
            </div>
        `;
        
        recipeCard.addEventListener('click', () => showRecipeDetail(recipe));
        recipesGrid.appendChild(recipeCard);
    });
}

// Show recipe detail
function showRecipeDetail(recipe) {
    const detailContent = document.getElementById('recipeDetailContent');
    
    detailContent.innerHTML = `
        <div class="recipe-detail-header">
            <img src="${recipe.image}" alt="${recipe.name}" class="recipe-detail-image" onerror="this.src='https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&h=400&fit=crop'">
            <h2 class="recipe-detail-title">${recipe.name}</h2>
            <div class="recipe-detail-meta">
                <span>⏱️ ${recipe.time} minutes</span>
                <span>👥 ${recipe.servings} servings</span>
                <span>🏷️ ${recipe.category}</span>
            </div>
        </div>
        
        <div class="recipe-detail-section">
            <h3>Ingredients</h3>
            <ul>
                ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
            </ul>
        </div>
        
        <div class="recipe-detail-section">
            <h3>Instructions</h3>
            <div class="recipe-detail-instructions">${recipe.instructions}</div>
        </div>
    `;
    
    recipeDetailModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Filter recipes
function filterRecipes(category) {
    currentFilter = category;
    let filtered = recipes;
    
    if (category !== 'all') {
        filtered = recipes.filter(recipe => recipe.category === category);
    }
    
    displayRecipes(filtered);
}

// Search recipes
function searchRecipes(query) {
    const searchTerm = query.toLowerCase().trim();
    
    if (!searchTerm) {
        filterRecipes(currentFilter);
        return;
    }
    
    let filtered = recipes.filter(recipe => {
        const matchesFilter = currentFilter === 'all' || recipe.category === currentFilter;
        const matchesSearch = 
            recipe.name.toLowerCase().includes(searchTerm) ||
            recipe.ingredients.some(ing => ing.toLowerCase().includes(searchTerm));
        
        return matchesFilter && matchesSearch;
    });
    
    displayRecipes(filtered);
}

// Add new recipe
function addRecipe(e) {
    e.preventDefault();
    
    const newRecipe = {
        id: Date.now(),
        name: document.getElementById('recipeName').value,
        category: document.getElementById('recipeCategory').value,
        time: parseInt(document.getElementById('recipeTime').value),
        servings: parseInt(document.getElementById('recipeServings').value),
        image: document.getElementById('recipeImage').value || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&h=300&fit=crop',
        ingredients: document.getElementById('recipeIngredients').value.split('\n').filter(ing => ing.trim()),
        instructions: document.getElementById('recipeInstructions').value
    };
    
    recipes.unshift(newRecipe);
    localStorage.setItem('recipes', JSON.stringify(recipes));
    
    addRecipeModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    recipeForm.reset();
    
    filterRecipes(currentFilter);
    
    // Show success message
    showNotification('Recipe added successfully! 🎉');
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 30px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 20px 30px;
        border-radius: 50px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        font-weight: 600;
        animation: slideIn 0.5s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.5s ease';
        setTimeout(() => notification.remove(), 500);
    }, 3000);
}

// Event Listeners
addRecipeBtn.addEventListener('click', () => {
    addRecipeModal.classList.add('active');
    document.body.style.overflow = 'hidden';
});

closeModal.addEventListener('click', () => {
    addRecipeModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

closeDetailModal.addEventListener('click', () => {
    recipeDetailModal.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close modals when clicking outside
addRecipeModal.addEventListener('click', (e) => {
    if (e.target === addRecipeModal) {
        addRecipeModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

recipeDetailModal.addEventListener('click', (e) => {
    if (e.target === recipeDetailModal) {
        recipeDetailModal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

recipeForm.addEventListener('submit', addRecipe);

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        filterRecipes(btn.dataset.category);
    });
});

searchBtn.addEventListener('click', () => {
    searchRecipes(searchInput.value);
});

searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchRecipes(searchInput.value);
    }
});

// Live search as user types
searchInput.addEventListener('input', () => {
    searchRecipes(searchInput.value);
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add animations for slideIn/slideOut notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Initialize display
displayRecipes(recipes);

// Add loading effect
window.addEventListener('load', () => {
    document.body.style.opacity = '0';
    setTimeout(() => {
        document.body.style.transition = 'opacity 0.5s';
        document.body.style.opacity = '1';
    }, 100);
});
