// var recipe = {
//     imgSource: "",
//     rating: "",
//     reviews: "",
//     recipeInfo: {
//         prepTime: "",
//         cookTime: "",
//         servings: ""
//     },
//     recipeQualities: {
//         recipeQuality1: "",
//         recipeQuality2: "",
//     },
//     recipeName: "",
//     recipeParagraph: "",
//     extendedPrep: false,
//     ingredients: [],
//     instructions: [],
//     nutrition: {
//         calories: "",
//         carb: "",
//         protein: "",
//         fat: "",
//         fiber: "",
//         sodium: ""
//     },
//     tips: []
// }
var recipe = {
    imgSource: "images/pizza.jpg",
    rating: "4.9",
    reviews: "(512 reviews)",
    recipeInfo: {
        prepTime: "90 min",
        cookTime: "12 min",
        servings: "2 people"
    },
    recipeQualities: {
        recipeQuality1: "Intermediate",
        recipeQuality2: "Italian"
    },
    recipeName: "Margherita Pizza",
    recipeParagraph: "Classic Italian pizza with fresh mozzarella and basil",
    extendedPrep: true,
    ingredients: [
        "300g pizza dough",
        "200g crushed tomatoes",
        "250g fresh mozzarella",
        "Fresh basil leaves",
        "2 tablespoons olive oil",
        "2 cloves garlic, minced",
        "Salt and pepper to taste",
        "Parmesan cheese for topping"
    ],
    instructions: [
        "Preheat your oven and baking stone or sheet to its highest setting.",
        "Stretch or roll the pizza dough into a thin round.",
        "Spread a thin layer of crushed tomatoes over the dough.",
        "Add minced garlic, olive oil, salt, pepper, fresh mozzarella, and parmesan.",
        "Bake until the crust is blistered and golden, then top with fresh basil."
    ],
    nutrition: {
        calories: "580 kcal",
        carb: "68g",
        protein: "24g",
        fat: "22g",
        fiber: "4g",
        sodium: "920mg"
    },
    tips: [
        "Let the dough come to room temperature before stretching so it doesn't snap back.",
        "Don't overload the sauce—a thin layer keeps the center crisp.",
        "Add fresh basil after baking so the leaves stay bright and fragrant."
    ]
};
const recipes = [
    {
        imgSource: "images/pizza.jpg",
        rating: "4.9",
        reviews: "(512 reviews)",
        recipeInfo: {
            prepTime: "90 min",
            cookTime: "12 min",
            servings: "2 people"
        },
        recipeQualities: {
            recipeQuality1: "Intermediate",
            recipeQuality2: "Italian"
        },
        recipeName: "Margherita Pizza",
        recipeParagraph: "Classic Italian pizza with fresh mozzarella and basil",
        extendedPrep: true,
        ingredients: [
            "300g pizza dough",
            "200g crushed tomatoes",
            "250g fresh mozzarella",
            "Fresh basil leaves",
            "2 tablespoons olive oil",
            "2 cloves garlic, minced",
            "Salt and pepper to taste",
            "Parmesan cheese for topping"
        ],
        instructions: [
            "Preheat your oven and baking stone or sheet to its highest setting.",
            "Stretch or roll the pizza dough into a thin round.",
            "Spread a thin layer of crushed tomatoes over the dough.",
            "Add minced garlic, olive oil, salt, pepper, fresh mozzarella, and parmesan.",
            "Bake until the crust is blistered and golden, then top with fresh basil."
        ],
        nutrition: {
            calories: "580 kcal",
            carb: "68g",
            protein: "24g",
            fat: "22g",
            fiber: "4g",
            sodium: "920mg"
        },
        tips: [
            "Let the dough come to room temperature before stretching so it doesn't snap back.",
            "Don't overload the sauce—a thin layer keeps the center crisp.",
            "Add fresh basil after baking so the leaves stay bright and fragrant."
        ]
    },
    {
        imgSource: "images/moussaka.jpg",
        rating: "4.8",
        reviews: "(234 reviews)",
        recipeInfo: {
            prepTime: "30 min",
            cookTime: "60 min",
            servings: "4 people"
        },
        recipeQualities: {
            recipeQuality1: "Intermediate",
            recipeQuality2: "Mediterranean"
        },
        recipeName: "Greek Moussaka",
        recipeParagraph: "Traditional layered eggplant casserole with lamb",
        extendedPrep: true,
        ingredients: [
            "2 large eggplants, sliced",
            "500g ground lamb",
            "1 onion, finely chopped",
            "3 cloves garlic, minced",
            "400g canned crushed tomatoes",
            "1 teaspoon ground cinnamon",
            "2 tablespoons olive oil",
            "Béchamel sauce for topping"
        ],
        instructions: [
            "Salt the eggplant slices and let them sit for 20 minutes, then pat dry and roast until golden.",
            "Sauté onion and garlic in olive oil until softened.",
            "Add ground lamb and cook until browned, draining any excess fat.",
            "Stir in crushed tomatoes and cinnamon, then simmer for 15 minutes.",
            "Layer eggplant and meat sauce in a baking dish, top with béchamel, and bake at 180°C for 40 minutes."
        ],
        nutrition: {
            calories: "620 kcal",
            carb: "38g",
            protein: "34g",
            fat: "36g",
            fiber: "7g",
            sodium: "780mg"
        },
        tips: [
            "Salt eggplant to remove bitterness.",
            "Don't skip the resting time—it helps set the layers.",
            "Use ground beef if lamb is unavailable.",
            "Make ahead and reheat for easier serving."
        ]
    },
    {
        imgSource: "images/shrimp-scampi.jpg",
        rating: "4.8",
        reviews: "(356 reviews)",
        recipeInfo: {
            prepTime: "10 min",
            cookTime: "15 min",
            servings: "2 people"
        },
        recipeQualities: {
            recipeQuality1: "Easy",
            recipeQuality2: "Seafood"
        },
        recipeName: "Shrimp Scampi",
        recipeParagraph: "Garlicky shrimp in white wine butter sauce",
        extendedPrep: false,
        ingredients: [
            "300g large shrimp, peeled and deveined",
            "200g linguine pasta",
            "4 tablespoons butter",
            "2 tablespoons olive oil",
            "4 cloves garlic, minced",
            "120ml dry white wine",
            "Juice of 1 lemon",
            "Fresh parsley and red pepper flakes"
        ],
        instructions: [
            "Boil linguine in salted water until al dente, reserving a splash of pasta water.",
            "Melt butter with olive oil in a large skillet over medium heat.",
            "Sauté garlic and red pepper flakes for 1 minute until fragrant.",
            "Add shrimp and cook 2 minutes per side until pink.",
            "Pour in white wine and lemon juice, simmer briefly, then toss with pasta and fresh parsley."
        ],
        nutrition: {
            calories: "510 kcal",
            carb: "52g",
            protein: "32g",
            fat: "18g",
            fiber: "3g",
            sodium: "690mg"
        },
        tips: [
            "Don't overcook shrimp—they cook very quickly.",
            "Use good quality white wine for best flavor.",
            "Toss pasta in sauce for maximum flavor absorption.",
            "Add extra lemon for bright, fresh taste."
        ]
    },
    {
        imgSource: "images/chicken-tacos.jpg",
        rating: "4.7",
        reviews: "(418 reviews)",
        recipeInfo: {
            prepTime: "15 min",
            cookTime: "15 min",
            servings: "3 people"
        },
        recipeQualities: {
            recipeQuality1: "Easy",
            recipeQuality2: "Mexican"
        },
        recipeName: "Spicy Chicken Tacos",
        recipeParagraph: "Zesty seared chicken wrapped in warm corn tortillas",
        extendedPrep: false,
        ingredients: [
            "400g chicken breast, diced",
            "6 small corn tortillas",
            "1 teaspoon chili powder",
            "1 teaspoon cumin",
            "1 avocado, sliced",
            "1/2 red onion, finely diced",
            "Fresh cilantro and lime wedges"
        ],
        instructions: [
            "Toss diced chicken with chili powder, cumin, salt, and a drizzle of oil.",
            "Cook chicken in a hot skillet for 6–8 minutes until golden and cooked through.",
            "Warm the corn tortillas in a dry pan for 30 seconds per side.",
            "Fill tortillas with chicken, red onion, avocado slices, and cilantro.",
            "Serve immediately with fresh lime wedges."
        ],
        nutrition: {
            calories: "460 kcal",
            carb: "42g",
            protein: "35g",
            fat: "16g",
            fiber: "8g",
            sodium: "540mg"
        },
        tips: [
            "Char the tortillas slightly over an open flame or hot cast-iron pan for extra flavor.",
            "Let the chicken rest 3 minutes before serving so it stays juicy.",
            "Add a spoonful of Greek yogurt or sour cream to balance the heat."
        ]
    },
    {
        imgSource: "images/beef-stir-fry.jpg",
        rating: "4.6",
        reviews: "(189 reviews)",
        recipeInfo: {
            prepTime: "20 min",
            cookTime: "10 min",
            servings: "4 people"
        },
        recipeQualities: {
            recipeQuality1: "Easy",
            recipeQuality2: "Asian"
        },
        recipeName: "Beef & Broccoli Stir-Fry",
        recipeParagraph: "Tender marinated beef and crisp broccoli in a savory soy glaze",
        extendedPrep: false,
        ingredients: [
            "450g flank steak, thinly sliced",
            "300g broccoli florets",
            "3 tablespoons soy sauce",
            "1 tablespoon sesame oil",
            "1 tablespoon cornstarch",
            "2 cloves garlic, minced",
            "1 teaspoon fresh ginger, grated",
            "Cooked jasmine rice for serving"
        ],
        instructions: [
            "Toss sliced beef with 1 tablespoon soy sauce and cornstarch.",
            "Blanch or steam broccoli florets for 2 minutes until bright green and tender-crisp.",
            "Sear beef in a hot wok or skillet with sesame oil until browned, then remove.",
            "Stir-fry garlic and ginger for 30 seconds, then return beef and broccoli to the pan.",
            "Pour in remaining soy sauce, toss until coated and glossy, and serve over rice."
        ],
        nutrition: {
            calories: "490 kcal",
            carb: "48g",
            protein: "36g",
            fat: "15g",
            fiber: "5g",
            sodium: "860mg"
        },
        tips: [
            "Freeze the steak for 15 minutes before slicing to get paper-thin cuts easily.",
            "Slice against the grain so the beef stays tender.",
            "Have all ingredients prepped before heating the pan—stir-frying moves fast."
        ]
    }
];


function renderRecipe(recipe) {
    document.getElementById("imgSource").src = recipe.imgSource;
    document.getElementById("rating").textContent = recipe.rating;
    document.getElementById("reviews").textContext = recipe.reviews;
    document.getElementById("prepTime").textContent = recipe.recipeInfo.prepTime;
    document.getElementById("cookTime").textContent = recipe.recipeInfo.cookTime;
    document.getElementById("servings").textContent = recipe.recipeInfo.servings;
    document.getElementById("recipeName").textContent = recipe.recipeName;
    document.getElementById("recipeParagraph").textContent = recipe.recipeParagraph;
    const warning = document.getElementById("extendedPrep")
    if (warning) {
        warning.classList.remove("d-none")
    } else {
        warning.classList.add("d-none")
    }
    var ingredients = ""
    
    for (var i = 0; i < recipe.ingredients.length; i++) {
        ingredients += `
            <div class="d-flex align-items-center gap-3 bg-subtle-primary p-5 rounded-5">
                <div class="bg-primary fg-white p-2 rounded-circle fw-bold fs-sm d-flex justify-content-center align-items-center"
                        style="width: 30px; height: 30px;" id="ingredientsNum">
                    <span>${i+1}</span>
                </div>
                <span id="ingredientsName">${recipe.ingredients[i]}</span>
            </div>
        `
        document.getElementById("ingredients-pane").innerHTML = ingredients
    }
    var instructions = ""
    
    for (var i = 0; i < recipe.instructions.length; i++) {
        instructions += `
            <div class="d-flex align-items-center gap-3 p-5 rounded-5">
                            <div class="bg-primary fg-white p-2 rounded-5 fw-bold fs-sm d-flex justify-content-center align-items-center"
                                style="width: 40px; height: 40px;">
                                <span>${i+1}</span>
                            </div>
                            <span id="instructionsSentence">${recipe.instructions[i]}</span>
                        </div>
        `
        document.getElementById("instructions-pane").innerHTML = instructions
    }
    var tips = ""
    for(var i=0; i<recipe.tips.length; i++){
        tips += `
            <div
                class="warning bg-subtle-warning d-flex justify-content-start align-items-center gap-4 border-start border-2 rounded-4 border-warning px-4 py-5 mb-2">
                <i class="fa-solid fa-circle-check fg-warning"></i>
                <div class="d-flex flex-column">
                    <span class="fw-semibold fs-sm fg-1" id="tip">${recipe.tips[i]}</span>
                </div>
            </div>
        `
    }
    document.getElementById("chef-tips-pane").innerHTML = tips
}

let currentIndex = -1;
function changeRecipe() {
    if (recipes.length === 0) return;

    let nextIndex = Math.floor(Math.random() * recipes.length);

    // Optional: avoid picking the exact same recipe twice in a row
    if (recipes.length > 1 && nextIndex === currentIndex) {
        nextIndex = (nextIndex + 1) % recipes.length;
    }

    currentIndex = nextIndex;
    renderRecipe(recipes[currentIndex]);
}
document.addEventListener("DOMContentLoaded", changeRecipe);

// 
