var allRecipes = [
    // French Onion Soup
  {
    title: "French Onion Soup",
    img: "./images/french-onion.jpg",
    description: "Classic French soup with caramelized onions and cheese",
    rating: 4.7,
    reviews: 267,
    prepTime: 60,
    cookTime: "60 min",
    servings: 4,
    level:"Intermediate",
    cuisine: "French",

    ingredients: [
      "4 large yellow onions, thinly sliced",
      "4 tbsp unsalted butter",
      "1/2 cup dry white wine",
      "1 liter beef broth",
      "4 sprigs fresh thyme",
      "1 bay leaf",
      "4 slices baguette, toasted",
      "1 1/2 cups grated Gruyère cheese",
      "1 1/2 cups tomato sauce",
    ],

    instruction: [
      "Melt the butter in a heavy pot over medium-low heat.",
      "Add the onions with a pinch of salt and cook for 40 minutes, stirring often, until deep golden brown.",
      "Pour in the wine and scrape up the browned bits from the bottom of the pot.",
      "Add the broth, thyme and bay leaf, then simmer for 20 minutes.",
      "Ladle the soup into oven-safe bowls and top each with a baguette slice and Gruyère.",
      "Broil for 3 to 5 minutes until the cheese is bubbly and golden.",
    ],
    nutrition: {
      calories: 380,
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg",
    },
    chefTips: [
      "Be patient with the onions: slow caramelization is where all the flavor comes from",
      "Use a mix of beef and chicken broth for a more balanced taste",
      "A splash of brandy or sherry at the end adds extra depth",
      "Slightly stale bread holds up better under the melted cheese",
    ],
  },
//   Thai Green Curry
  {
    title: "Thai Green Curry",
    img: "./images/green-cury.jpg",
    description: "Fragrant coconut curry with tender chicken and fresh Thai basil",
    rating: 4.8,
    reviews: 412,
    prepTime: 25,
    cookTime: "25 min",
    servings: 4,
    level: "Intermediate",
    cuisine: "Thai",

    ingredients: [
      "3 tbsp green curry paste",
      "2 cans (400ml each) coconut milk",
      "500g chicken breast, sliced",
      "1 Thai eggplant, cubed",
      "1 red bell pepper, sliced",
      "2 tbsp fish sauce",
      "1 tbsp palm sugar",
      "1 cup Thai basil leaves",
    ],

    instruction: [
      "Heat a splash of the thick coconut cream in a wok and fry the curry paste for 2 minutes until fragrant.",
      "Add the chicken and stir until it is no longer pink on the outside.",
      "Pour in the remaining coconut milk and bring to a gentle simmer.",
      "Add the eggplant and bell pepper and cook for 10 minutes.",
      "Season with fish sauce and palm sugar, then taste and adjust.",
      "Stir in the Thai basil and serve over jasmine rice.",
    ],
    nutrition: {
      calories: 520,
      protein: "34g",
      carbs: "18g",
      fat: "36g",
      fiber: "5g",
      sodium: "1100mg",
    },
    chefTips: [
      "Fry the curry paste in the thick coconut cream first to release its aroma",
      "Never boil coconut milk hard or it will split and turn oily",
      "Add the basil off the heat so it stays bright and fragrant",
      "Balance the dish with fish sauce for salt and palm sugar for sweetness",
    ],
  },
//   Honey Garlic Salmon
  {
    title: "Honey Garlic Salmon",
    img: "./images/salmon.jpg",
    description: "Pan-seared salmon glazed with a sticky sweet garlic sauce",
    rating: 4.6,
    reviews: 328,
    prepTime: 50,
    cookTime: "15 min",
    servings: 2,
    level: "Easy",
    cuisine: "American",

    ingredients: [
      "2 salmon fillets (about 180g each)",
      "3 tbsp honey",
      "4 cloves garlic, minced",
      "2 tbsp soy sauce",
      "1 tbsp lemon juice",
      "1 tbsp olive oil",
      "1 tbsp butter",
      "Fresh parsley, chopped",
    ],

    instruction: [
      "Pat the salmon dry and season with salt and pepper.",
      "Whisk together the honey, soy sauce, lemon juice and half of the garlic.",
      "Heat the oil in a skillet over medium-high heat and sear the salmon skin-side up for 4 minutes.",
      "Flip the fillets, add the butter and remaining garlic, and cook for 2 minutes.",
      "Pour in the honey sauce and spoon it over the salmon for 2 to 3 minutes until thick and glossy.",
      "Garnish with parsley and serve right away.",
    ],
    nutrition: {
      calories: 410,
      protein: "36g",
      carbs: "24g",
      fat: "19g",
      fiber: "0g",
      sodium: "720mg",
    },
    chefTips: [
      "Dry the fillets well so they sear instead of steaming",
      "Do not move the salmon while it sears to get a golden crust",
      "Watch the sauce closely: honey burns fast once it thickens",
      "Salmon is done when it flakes easily and reaches 63°C inside",
    ],
  },
//  Pad Thai
  {
    title: "Pad Thai",
    img: "./images/pad-thai.jpg",
    description: "Stir-fried rice noodles with shrimp, egg and a tangy tamarind sauce",
    rating: 4.5,
    reviews: 389,
    prepTime: 30,
    cookTime: "15 min",
    servings: 3,
    level: "Intermediate",
    cuisine: "Thai",

    ingredients: [
      "250g flat rice noodles",
      "250g medium shrimp, peeled",
      "3 tbsp tamarind paste",
      "2 tbsp fish sauce",
      "2 tbsp brown sugar",
      "2 eggs",
      "1 cup bean sprouts",
      "1/3 cup crushed roasted peanuts",
      "3 spring onions, sliced",

    ],

    instruction: [
      "Soak the rice noodles in warm water for 20 to 30 minutes until pliable, then drain.",
      "Mix the tamarind paste, fish sauce and brown sugar to make the sauce.",
      "Stir-fry the shrimp in a hot wok until pink, then push them to the side.",
      "Scramble the eggs in the same wok until just set.",
      "Add the noodles and sauce and toss for 2 to 3 minutes until the noodles absorb the sauce.",
      "Fold in the bean sprouts and spring onions, then top with peanuts and serve with lime.",
    ],
    nutrition: {
      calories: 540,
      protein: "28g",
      carbs: "72g",
      fat: "16g",
      fiber: "4g",
      sodium: "1250mg",
    },
    chefTips: [
      "Do not over-soak the noodles, they finish cooking in the wok",
      "Cook in small batches so the wok stays very hot",
      "Squeeze lime over the plate right before eating to brighten the flavors",
      "Taste the sauce before cooking and adjust the sweet, sour and salty balance",
    ],
  },
//   Chicken Tikka Masala
  {
    title: "Chicken Tikka Masala",
    img: "./images/chicken-tikka-masala.jpg",
    description: "Rich and creamy Indian curry with tender chicken pieces",
    rating: 4.7,
    reviews: 389,
    prepTime: 48,
    cookTime: "30 min",
    servings: 4,
    level: "Intermediate",
    cuisine: "Indian",

    ingredients: [
      "700g boneless chicken thighs, cubed",
      "1 cup plain yogurt",
      "2 tbsp tikka masala spice blend",
      "1 large onion, finely chopped",
      "4 cloves garlic and 1 tbsp grated ginger",
      "1 can (400g) crushed tomatoes",
      "1 cup heavy cream",
      "2 tbsp butter",

    ],

    instruction: [
      "Mix the chicken with the yogurt, half the spices, salt and lemon juice, then marinate.",
      "Grill or pan-sear the chicken until lightly charred, about 8 minutes.",
      "Melt the butter in a pot and cook the onion until soft and golden.",
      "Add the garlic, ginger and remaining spices and stir for 1 minute.",
      "Pour in the tomatoes and simmer for 10 minutes, then stir in the cream.",
      "Add the chicken and simmer for 10 more minutes. Garnish with cilantro and serve with rice or naan.",
    ],
    nutrition: {
      calories: 490,
      protein: "38g",
      carbs: "16g",
      fat: "30g",
      fiber: "3g",
      sodium: "860mg",
    },
    chefTips: [
      "Marinate chicken overnight for deeper flavor",
      "Char the chicken well: the smoky edges are what make the dish taste authentic",
      "Use chicken thighs instead of breast so the meat stays juicy",
      "Finish with a pinch of kasuri methi (dried fenugreek) for restaurant-style aroma",
    ],
  },
//   Mediterranean Quinoa Bowl
  {
    title: "Mediterranean Quinoa Bowl",
    img: "./images/mediterranean.jpg",
    description: "Fresh and filling bowl with quinoa, veggies, olives and feta",
    rating: 4.4,
    reviews: 176,
    prepTime: 20,
    cookTime: "15 min",
    servings: 2,
    level: "Easy",
    cuisine: "Mediterranean",

    ingredients: [
      "1 cup quinoa, rinsed",
      "1 cucumber, diced",
      "1 cup cherry tomatoes, halved",
      "1/2 red onion, thinly sliced",
      "1/2 cup Kalamata olives",
      "1/2 cup crumbled feta",
      "1 can (400g) chickpeas, drained",
      "3 tbsp olive oil and 2 tbsp lemon juice",
    ],

    instruction: [
      "Cook the quinoa in 2 cups of salted water for 15 minutes, then fluff with a fork and let it cool slightly.",
      "Whisk the olive oil, lemon juice, oregano, salt and pepper into a dressing.",
      "Combine the cucumber, tomatoes, onion, olives and chickpeas in a large bowl.",
      "Add the quinoa and dressing and toss gently.",
      "Divide into bowls and top with feta.",
    ],
    nutrition: {
      calories: 450,
      protein: "17g",
      carbs: "54g",
      fat: "20g",
      fiber: "10g",
      sodium: "640mg",
    },
    chefTips: [
      "Rinse the quinoa well to remove its natural bitterness",
      "Toast the dry quinoa for a minute before boiling for a nuttier flavor",
      "Dress the bowl just before serving so the vegetables stay crisp",
      "It keeps well in the fridge for 3 days, making it great for meal prep",
    ],
  },
//   Creamy Spaghetti Carbonara
  {
    title: "Creamy Spaghetti Carbonara",
    img: "./images/spaghetti.jpg",
    description: "Silky Roman pasta with crispy guanciale, eggs and Pecorino",
    rating: 4.9,
    reviews: 503,
    prepTime: 46,
    cookTime: "20 min",
    servings: 4,
    level: "Intermediate",
    cuisine: "Italian",

    ingredients: [
      "400g spaghetti",
      "150g guanciale or pancetta, diced",
      "4 egg yolks plus 1 whole egg",
      "1 cup grated Pecorino Romano",
      "1 tsp freshly ground black pepper",
      "Salt for the pasta water",
    ],

    instruction: [
      "Boil the spaghetti in well-salted water until al dente and reserve 1 cup of the pasta water.",
      "Cook the guanciale in a cold pan over medium heat until crisp and the fat has rendered.",
      "Whisk the egg yolks, whole egg, Pecorino and pepper in a bowl.",
      "Toss the drained pasta in the pan with the guanciale off the heat.",
      "Quickly stir in the egg mixture, adding splashes of pasta water until creamy.",
      "Serve immediately with extra Pecorino and pepper.",
    ],
    nutrition: {
      calories: 620,
      protein: "27g",
      carbs: "68g",
      fat: "26g",
      fiber: "3g",
      sodium: "890mg",
    },
    chefTips: [
      "Take the pan off the heat before adding the eggs to avoid scrambling them",
      "Starchy pasta water is the secret to a silky sauce, so never skip it",
      "Authentic carbonara uses no cream at all",
      "Use freshly cracked pepper, it is a main flavor in this dish",
    ],
  },
//   Beef Tacos
  {
    title: "Beef Tacos",
    img: "./images/tacos.jpg",
    description: "Seasoned ground beef in warm tortillas with fresh toppings",
    rating: 4.5,
    reviews: 294,
    prepTime: 15,
    cookTime: "15 min",
    servings: 4,
    level: "Easy",
    cuisine: "Mexican",

    ingredients: [
      "500g ground beef",
      "1 tbsp chili powder, 1 tsp cumin, 1 tsp paprika",
      "1 small onion, diced",
      "2 cloves garlic, minced",
      "8 small corn tortillas",
      "1 cup shredded lettuce",
      "1 tomato, diced",
      "1 cup shredded cheddar",
      "Sour cream and lime wedges",
    ],

    instruction: [
      "Brown the beef in a skillet over medium-high heat, breaking it up as it cooks.",
      "Add the onion and garlic and cook for 3 minutes.",
      "Stir in the spices and 1/4 cup water and simmer for 5 minutes until saucy.",
      "Warm the tortillas in a dry pan for 30 seconds on each side.",
      "Fill each tortilla with beef and top with lettuce, tomato, cheese and sour cream.",
      "Serve with lime wedges.",
    ],
    nutrition: {
      calories: 430,
      protein: "27g",
      carbs: "32g",
      fat: "22g",
      fiber: "5g",
      sodium: "720mg",
    },
    chefTips: [
      "Drain excess fat from the beef so the tacos are not greasy",
      "Warm the tortillas directly over a flame for a lightly charred flavor",
      "A squeeze of lime at the end wakes up all the flavors",
      "Set up a topping bar and let everyone build their own",
    ],
  },
//   Classic Beef Burger
  {
    title: "Classic Beef Burger",
    img: "./images/burger.jpg",
    description: "Juicy grilled beef patty with melted cheese on a toasted bun",
    rating: 4.6,
    reviews: 451,
    prepTime: 15,
    cookTime: "12 min",
    servings: 4,
    level: "Easy",
    cuisine: "American",

    ingredients: [
      "700g ground beef (80/20)",
      "4 brioche burger buns",
      "4 slices cheddar cheese",
      "1 tomato, sliced",
      "Lettuce leaves and pickles",
      "1 red onion, sliced",
      "2 tbsp butter",
      "Ketchup, mustard and mayonnaise",
    ],

    instruction: [
      "Divide the beef into 4 loose patties and press a shallow dimple in the center of each.",
      "Season generously with salt and pepper right before cooking.",
      "Cook on a hot grill or skillet for 4 minutes per side.",
      "Add the cheese in the last minute and cover so it melts.",
      "Butter the buns and toast them cut-side down until golden.",
      "Assemble with sauces, lettuce, tomato, pickles and onion.",
    ],
    nutrition: {
      calories: 680,
      protein: "41g",
      carbs: "38g",
      fat: "40g",
      fiber: "2g",
      sodium: "950mg",
    },
    chefTips: [
      "Use beef with at least 20% fat for the juiciest burger",
      "Handle the meat as little as possible so the patties stay tender",
      "Never press down on the patty while it cooks, you will squeeze out the juices",
      "Let the cooked burgers rest for 2 minutes before assembling",
    ],
  },
//   Teriyaki Chicken Bowl
  {
    title: "Teriyaki Chicken Bowl",
    img: "./images/teriyaki-chicken-bowl.jpg",
    description: "Glazed teriyaki chicken over rice with steamed vegetables",
    rating: 4.6,
    reviews: 337,
    prepTime: 20,
    cookTime: "20 min",
    servings: 3,
    level: "Easy",
    cuisine: "Japanese",

    ingredients: [
      "600g chicken thighs, cut into pieces",
      "1/3 cup soy sauce",
      "3 tbsp mirin",
      "2 tbsp brown sugar",
      "1 tbsp grated ginger and 2 cloves garlic",
      "1 tbsp cornstarch mixed with 2 tbsp water",
      "2 cups cooked white rice",
      "1 cup steamed broccoli",
      "Sesame seeds and sliced spring onions",
    ],

    instruction: [
      "Mix the soy sauce, mirin, brown sugar, ginger and garlic to make the teriyaki sauce.",
      "Sear the chicken in a hot oiled pan until golden, about 6 minutes.",
      "Pour in the sauce and simmer for 5 minutes.",
      "Stir in the cornstarch slurry and cook for 1 minute until the sauce turns glossy and thick.",
      "Serve the chicken over rice with broccoli.",
      "Finish with sesame seeds and spring onions.",
    ],
    nutrition: {
      calories: 560,
      protein: "37g",
      carbs: "62g",
      fat: "17g",
      fiber: "4g",
      sodium: "1180mg",
    },
    chefTips: [
      "Homemade teriyaki beats bottled: it is just 4 pantry ingredients",
      "Thighs stay juicier than breast under the sticky glaze",
      "Add the cornstarch slurry off a rolling boil to avoid lumps",
      "Prep a double batch of sauce and keep it in the fridge for a week",
    ],
  },
//   Caesar Salad
  {
    title: "Caesar Salad",
    img: "./images/ceasar-salad.jpg",
    description: "Crisp romaine tossed in creamy Caesar dressing with croutons and parmesan",
    rating: 4.3,
    reviews: 208,
    prepTime: 20,
    cookTime: "10 min",
    servings: 2,
    level: "Easy",
    cuisine: "American",

    ingredients: [
      "2 romaine hearts, chopped",
      "1/2 cup shaved Parmesan",
      "1 cup bread cubes",
      "2 tbsp olive oil",
      "1/3 cup mayonnaise",
      "2 anchovy fillets, minced",
      "1 clove garlic and 1 tbsp lemon juice",
      "1 tsp Dijon mustard",
    ],

    instruction: [
      "Toss the bread cubes with olive oil and salt and bake at 190°C for 8 to 10 minutes until crunchy.",
      "Mash the anchovies and garlic into a paste.",
      "Whisk in the mayonnaise, lemon juice, mustard and half the Parmesan to make the dressing.",
      "Toss the romaine with the dressing until evenly coated.",
      "Top with croutons and the remaining Parmesan and serve at once.",
    ],
    nutrition: {
      calories: 340,
      protein: "10g",
      carbs: "18g",
      fat: "26g",
      fiber: "3g",
      sodium: "780mg",
    },
    chefTips: [
      "Chill the romaine and wash it well so every leaf is crisp",
      "Anchovies melt into the dressing and add savory depth, not a fishy taste",
      "Add grilled chicken to turn it into a full meal",
      "Dress the salad right before serving so the croutons stay crunchy",
    ],
  },
//   BBQ Pulled Pork
  {
    title: "BBQ Pulled Pork",
    img: "./images/bbq-pulled-pork.jpg",
    description: "Slow-cooked smoky pork shoulder shredded and tossed in tangy BBQ sauce",
    rating: 4.8,
    reviews: 376,
    prepTime: 50,
    cookTime: "480 min",
    servings: 8,
    level: "Intermediate",
    cuisine: "American",

    ingredients: [
      "2 kg pork shoulder",
      "3 tbsp brown sugar",
      "2 tbsp smoked paprika",
      "1 tbsp garlic powder and 1 tbsp onion powder",
      "1 tbsp salt and 1 tsp black pepper",
      "1 cup BBQ sauce",
      "1/2 cup apple cider vinegar",
      "8 burger buns and coleslaw to serve",
    ],

    instruction: [
      "Mix all the dry spices into a rub and massage it all over the pork.",
      "Place the pork in a slow cooker with the vinegar poured around it.",
      "Cook on low for 8 hours until the meat falls apart easily.",
      "Shred the pork with two forks, discarding excess fat.",
      "Stir in the BBQ sauce and some of the cooking juices.",
      "Pile onto buns with coleslaw.",
    ],
    nutrition: {
      calories: 480,
      protein: "36g",
      carbs: "34g",
      fat: "22g",
      fiber: "2g",
      sodium: "1050mg",
    },
    chefTips: [
      "Rub the pork the night before for deeper flavor",
      "Do not trim all the fat, it keeps the meat moist during the long cook",
      "Broil the shredded pork for 5 minutes for crispy edges",
      "Moisten the shredded meat with its own cooking juices, not extra sauce",
    ],
  },
//   Chicken Stir-Fry
  {
    title: "Chicken Stir-Fry",
    img: "./images/stir-fry.jpg",
    description: "Quick and colorful chicken and vegetables in a savory garlic-ginger sauce",
    rating: 4.4,
    reviews: 245,
    prepTime: 20,
    cookTime: "10 min",
    servings: 3,
    level: "Easy",
    cuisine: "Asian",

    ingredients: [
      "500g chicken breast, thinly sliced",
      "1 red bell pepper and 1 carrot, sliced",
      "1 cup broccoli florets",
      "1 cup snap peas",
      "3 tbsp soy sauce and 1 tbsp oyster sauce",
      "1 tbsp grated ginger and 3 cloves garlic",
      "1 tsp cornstarch",
      "2 tbsp vegetable oil",
    ],

    instruction: [
      "Toss the chicken with 1 tbsp soy sauce and the cornstarch.",
      "Heat the oil in a wok over very high heat and sear the chicken for 3 minutes, then remove.",
      "Stir-fry the carrot and broccoli for 3 minutes.",
      "Add the pepper, snap peas, garlic and ginger and cook for 1 minute.",
      "Return the chicken and pour in the soy and oyster sauces with a splash of water.",
      "Toss for 1 minute until glossy and serve over rice.",
    ],
    nutrition: {
      calories: 360,
      protein: "35g",
      carbs: "20g",
      fat: "15g",
      fiber: "5g",
      sodium: "980mg",
    },
    chefTips: [
      "Prep every ingredient before turning on the heat, stir-frying is fast",
      "Do not overcrowd the wok or the food will steam instead of sear",
      "Cut the vegetables to similar sizes so they cook evenly",
      "Velveting the chicken with cornstarch keeps it tender",
    ],
  },
//   Shrimp Scampi
  {
    title: "Shrimp Scampi",
    img: "./images/shrimp.jpg",
    description: "Garlicky buttery shrimp in a white wine lemon sauce over linguine",
    rating: 4.7,
    reviews: 318,
    prepTime: 55,
    cookTime: "15 min",
    servings: 4,
    level: "Easy",
    cuisine: "Italian",

    ingredients: [
      "400g linguine",
      "500g large shrimp, peeled and deveined",
      "4 tbsp butter",
      "5 cloves garlic, minced",
      "1/2 cup dry white wine",
      "Juice and zest of 1 lemon",
      "1/2 tsp red pepper flakes",
      "Fresh parsley, chopped",
    ],

    instruction: [
      "Cook the linguine until al dente and reserve 1/2 cup pasta water.",
      "Melt half of the butter in a large skillet and sear the shrimp for 1 to 2 minutes per side, then set aside.",
      "Add the garlic and pepper flakes to the pan and cook for 30 seconds.",
      "Pour in the wine and lemon juice and reduce by half.",
      "Stir in the remaining butter, then toss in the pasta, shrimp and a splash of pasta water.",
      "Finish with lemon zest and parsley.",
    ],
    nutrition: {
      calories: 520,
      protein: "30g",
      carbs: "64g",
      fat: "15g",
      fiber: "3g",
      sodium: "760mg",
    },
    chefTips: [
      "Shrimp cook in minutes, pull them as soon as they turn pink and curl into a C",
      "Add the garlic late so it does not turn bitter",
      "Use a wine you would actually drink",
      "Finish with cold butter off the heat for a silky sauce",
    ],
  },
//   Vegetable Curry
  {
    title: "Vegetable Curry",
    img: "./images/vegetable-curry.jpg",
    description: "Hearty vegan curry with chickpeas and seasonal vegetables in coconut sauce",
    rating: 4.5,
    reviews: 189,
    prepTime: 20,
    cookTime: "30 min",
    servings: 4,
    level: "Easy",
    cuisine: "Indian",

    ingredients: [
      "1 can (400g) chickpeas, drained",
      "2 potatoes, cubed",
      "1 cup cauliflower florets",
      "1 cup spinach",
      "1 onion, diced and 3 cloves garlic",
      "2 tbsp curry powder",
      "1 can (400ml) coconut milk",
      "1 can (400g) diced tomatoes",
      "2 tbsp vegetable oil",
    ],

    instruction: [
      "Sauté the onion in oil for 5 minutes until soft, then add the garlic.",
      "Stir in the curry powder and cook for 1 minute until fragrant.",
      "Add the tomatoes, coconut milk, potatoes and cauliflower.",
      "Simmer covered for 20 minutes until the potatoes are tender.",
      "Add the chickpeas and spinach and cook for 5 more minutes.",
      "Season with salt and serve with rice or naan.",
    ],
    nutrition: {
      calories: 390,
      protein: "11g",
      carbs: "46g",
      fat: "20g",
      fiber: "11g",
      sodium: "610mg",
    },
    chefTips: [
      "Toast the curry powder in the oil to unlock its full flavor",
      "Add quick-cooking vegetables like spinach at the end",
      "The curry tastes even better the next day",
      "Finish with a squeeze of lemon to brighten the sauce",
    ],
  },
//   Margherita Pizza
  {
    title: "Margherita Pizza",
    img: "./images/pizza.jpg",
    description: "Neapolitan-style pizza with tomato sauce, fresh mozzarella and basil",
    rating: 4.8,
    reviews: 462,
    prepTime: 90,
    cookTime: "12 min",
    servings: 2,
    level: "Intermediate",
    cuisine: "Italian",

    ingredients: [
      "300g bread flour",
      "1 tsp instant yeast and 1 tsp salt",
      "190ml warm water",
      "1/2 cup crushed San Marzano tomatoes",
      "200g fresh mozzarella, torn",
      "Fresh basil leaves",
      "2 tbsp olive oil",
    ],

    instruction: [
      "Mix the flour, yeast, salt and water, then knead for 8 to 10 minutes until smooth.",
      "Let the dough rise covered for 1 hour until doubled in size.",
      "Preheat the oven with a pizza stone or tray to its highest setting, about 250°C.",
      "Stretch the dough into a 30cm round and spread the tomatoes on top, leaving a border.",
      "Add the mozzarella and bake for 8 to 12 minutes until the crust is blistered.",
      "Top with fresh basil and a drizzle of olive oil.",
    ],
    nutrition: {
      calories: 610,
      protein: "26g",
      carbs: "78g",
      fat: "20g",
      fiber: "4g",
      sodium: "1020mg",
    },
    chefTips: [
      "Preheat the oven for at least 30 minutes, a very hot oven is the key to a good crust",
      "Drain the mozzarella on paper towels so the pizza does not turn soggy",
      "Keep the toppings light, less is more on a Margherita",
      "Add the basil after baking so it stays fresh and green",
    ],
  },
];

var oldVal=null;
// !call el func to execute the first time u enter el website


function getRandomRecipe(){
    // generat el random no. and get it's intger no.
    var newVal =Math.floor(Math.random()*allRecipes.length);
    while(oldVal === newVal){
        newVal=Math.floor(Math.random()*allRecipes.length);
    }
    oldVal=newVal;
    // console.log(newVal);

    // ** ingredients looping
    var ingredientsCartona=''
    for (var i = 0; i < allRecipes[newVal].ingredients.length; i++) {
        ingredientsCartona+=`
        <li
            class="list-item-content d-flex align-items-center mb-12"
        >
            <div
            class="num-itm fs-12 fw-bold bg-semi-orange text-white rounded-circle d-flex align-items-center justify-content-center"
            >
            ${i+1}
            </div>
            <span class="text-meduim-gray">
            ${allRecipes[newVal].ingredients[i]}
            </span>
        </li>
        `
    }
    // ** instructions looping
    var instructionsCartona=''
    for (var i = 0; i < allRecipes[newVal].instruction.length; i++) {
        instructionsCartona+=`
            <li
                    class="list-item-content d-flex align-items-center mb-24"
                >
                    <div
                    class="num-itm fw-bold me-3 fs-20 bg-semi-orange text-white rounded-4 d-flex align-items-center justify-content-center"
                    >
                    ${i+1}
                    </div>
                    <span class="text-meduim-gray pt-2">
                    ${allRecipes[newVal].instruction[i]}
                    </span
                    >
                </li>
        `
    }
    // ** chef's tips looping
    var tipsCartona=''
    for (var i = 0; i < allRecipes[newVal].chefTips.length; i++) {
        tipsCartona+=`
            <div class="tip-item d-flex rounded-12 p-3 mb-3">
                <div class="tip-icn">
                <i class="fa-solid fa-check-circle fa-lg"></i>
                </div>
                <p class="text-meduim-gray">
                ${allRecipes[newVal].chefTips[i]}
                </p>
            </div>
        `
    }

    var allRecipeDetails =document.getElementById('whole-data-sec').innerHTML=`
            <div
          id="whole-data-sec"
          class="row vh-100 overflow-y-auto bg-white rounded-24 main-lg-shadow border-main-full"
        >
          <div class="col-md-5 px-0 position-relative">
            <div class="left-content-side bg-warning overflow-hidden h-100">
              <img
                class="w-100 h-100 object-fit-cover"
                src="${allRecipes[newVal].img}"
                alt="${allRecipes[newVal].title}"
              />
              <!-- rating layer -->
              <div
                class="rating-layer d-flex align-items-center bg-white position-absolute main-lg-shadow py-2 px-3 rounded-pill"
              >
                <i class="fa-solid fa-star text-star fa-sm me-2"></i>
                <span class="fw-semibold text-dark me-2">${allRecipes[newVal].rating}</span>
                <span class="fs-14 text-light-gray">(${allRecipes[newVal].reviews} reviews)</span>
              </div>
              <!-- time & servingNo. details layer -->
              <div
                class="img-caption-details-layer d-flex align-items-center main-lg-shadow rounded-4 p-24 bg-light-white position-absolute"
              >
                <!-- 1 -->
                <div class="col-4 prep-time-caption text-center">
                  <i class="fa-solid fa-clock fa-xl text-semi-orange"></i>
                  <p class="fs-14 text-light-gray mt-1 mb-0">Prep Time</p>
                  <p class="fw-bold text-dark mb-0">${allRecipes[newVal].prepTime} min</p>
                </div>
                <!-- 2 -->
                <div class="col-4 prep-time-caption text-center">
                  <i class="fa-solid fa-fire-burner fa-xl text-red"></i>
                  <p class="fs-14 text-light-gray mt-1 mb-0">Cook Time</p>
                  <p class="fw-bold text-dark mb-0">${allRecipes[newVal].cookTime}</p>
                </div>
                <!-- 3 -->
                <div class="col-4 prep-time-caption text-center">
                  <i class="fa-solid fa-users fa-xl text-blue"></i>
                  <p class="fs-14 text-light-gray mt-1 mb-0">Servings</p>
                  <p class="fw-bold text-dark mb-0">${allRecipes[newVal].servings} people</p>
                </div>
              </div>
            </div>
          </div>
          <div class="col-md-7 p-40 ">
            <div class="right-content-side h-100">
              <!-- *top data -->
              <div
                class="recipe-detaitled-info d-flex align-items-center justify-content-between mb-24"
              >
                <!-- left -->
                <div class="info-left-data ">
                  <!-- el 2 spans -->
                  <div class="type-of-food mb-12">
                    <span
                      class="fs-12 fw-semibold text-span-green p-spans rounded-pill bg-extra-light-green me-12"
                      >${allRecipes[newVal].level}</span
                    >
                    <span
                      class="fs-12 fw-semibold text-span-blue p-spans rounded-pill bg-extra-light-blue"
                      >${allRecipes[newVal].cuisine}</span
                    >
                  </div>
                  <h2 class="fw-bold fs-36 text-dark">${allRecipes[newVal].title}</h2>
                  <p class="desc-p text-gray fs-18 mb-0">
                    ${allRecipes[newVal].description}
                  </p>
                </div>
                <!-- right -->
                <div class="save-share-part ">
                  <button
                    class="save-icn border-0 bg-extra-l-orange text-orange rounded-12 me-2 p-0"
                  >
                    <i class="fa-solid fa-bookmark"></i>
                  </button>
                  <button
                    class="share-icn border-0 bg-extra-l-orange text-orange rounded-12 p-0"
                  >
                    <i class="fa-solid fa-share-nodes"></i>
                  </button>
                </div>
              </div>
              <!-- *alert -->
              <div
                class="high-prep-time-alert ${allRecipes[newVal].prepTime > 45 ? true : 'd-none'} d-flex align-items-center rounded-3 bg-extra-light-red p-3 mb-24"
              >
                <i
                  class=" fa-solid fa-triangle-exclamation text-red fa-lg me-12"
                ></i>
                <div class="alert-caption">
                  <p class="mb-0 fw-semibold text-bloody-red">
                    Extended Preparation Time
                  </p>
                  <p class="mb-0 fs-14 text-upper-med-red">
                    This recipe requires more than 45 minutes to prepare. Plan
                    accordingly!
                  </p>
                </div>
              </div>
              <!-- *nav and tabs -->
              <ul class="nav nav-pills p-3 mb-24" id="pills-tab" role="tablist">
                <!-- tab 1 -->
                <li
                  class="nav-item d-flex align-items-center justify-content-center fw-semibold col-3"
                  role="presentation"
                >
                  <button
                    class="nav-link active p-0 pb-2"
                    id="pills-home-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-ingredients"
                    type="button"
                    role="tab"
                    aria-controls="pills-ingredients"
                    aria-selected="true"
                  >
                    <i class="fa-solid fa-list-check me-2"></i
                    ><span>Ingredients</span>
                  </button>
                </li>
                <!-- tab 2 -->
                <li
                  class="nav-item d-flex align-items-center justify-content-center fw-semibold col-3"
                  role="presentation"
                >
                  <button
                    class="nav-link p-0 pb-2"
                    id="pills-profile-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-instructions"
                    type="button"
                    role="tab"
                    aria-controls="pills-instructions"
                    aria-selected="false"
                  >
                    <i class="fa-solid fa-book-open me-2"></i
                    ><span>Instructions</span>
                  </button>
                </li>
                <!-- tab 3 -->
                <li
                  class="nav-item d-flex align-items-center justify-content-center fw-semibold col-3"
                  role="presentation"
                >
                  <button
                    class="nav-link p-0 pb-2"
                    id="pills-contact-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-nutrition"
                    type="button"
                    role="tab"
                    aria-controls="pills-nutrition"
                    aria-selected="false"
                  >
                    <i class="fa-solid fa-chart-pie me-2"></i
                    ><span>Nutrition</span>
                  </button>
                </li>
                <!-- tab 4 -->
                <li
                  class="nav-item d-flex align-items-center justify-content-center fw-semibold col-3"
                  role="presentation"
                >
                  <button
                    class="nav-link p-0 pb-2"
                    id="pills-contact-tab"
                    data-bs-toggle="pill"
                    data-bs-target="#pills-tips"
                    type="button"
                    role="tab"
                    aria-controls="pills-tips"
                    aria-selected="false"
                  >
                    <i class="fa-solid fa-lightbulb me-2"></i
                    ><span>Chef's Tips</span>
                  </button>
                </li>
              </ul>
              <!-- ! el contenttt of tabss -->
              <div class="tab-content overflow-y-auto" id="pills-tabContent">
                <!-- first-content tab -->
                <div
                  class="tab-pane show active h-100 rounded-4 p-24"
                  id="pills-ingredients"
                  role="tabpanel"
                  aria-labelledby="pills-home-tab"
                  tabindex="0"
                >
                  <ul class="ingredients-list list-unstyled">
                    <!-- 1 -->
                    ${ingredientsCartona}
                  </ul>
                </div>
                <!-- second-content tab -->
                <div
                  class="tab-pane"
                  id="pills-instructions"
                  role="tabpanel"
                  aria-labelledby="pills-profile-tab"
                  tabindex="0"
                >
                  <ul class="ingredients-list list-unstyled">
                    <!-- 1 -->
                    ${instructionsCartona}
                  </ul>
                </div>
                <!-- third-content tab -->
                <div
                  class="tab-pane"
                  id="pills-nutrition"
                  role="tabpanel"
                  aria-labelledby="pills-contact-tab"
                  tabindex="0"
                >
                  <div class="container">
                    <div class="row g-3">
                      <!-- 1 -->
                      <div class="col-md-6">
                        <div
                          class="macros-details-inner bg-macros rounded-12 p-3 d-flex justify-content-between align-items-center"
                        >
                          <!-- left -->
                          <div class="macros-left d-flex align-items-center">
                            <div
                              class="macros-icn-representor d-flex align-items-center justify-content-center me-12 rounded-3 bg-extra-l-orange"
                            >
                              <i class="fa-solid fa-fire text-fire-icn"></i>
                            </div>
                            <span class="fw-medium text-meduim-gray"
                              >Calories</span
                            >
                          </div>
                          <!-- right -->
                          <span class="text-dark fs-20 fw-bold">${allRecipes[newVal].nutrition.calories} kcal</span>
                        </div>
                      </div>
                      <!-- 2 -->
                      <div class="col-md-6">
                        <div
                          class="macros-details-inner bg-macros rounded-12 p-3 d-flex justify-content-between align-items-center"
                        >
                          <!-- left -->
                          <div class="macros-left d-flex align-items-center">
                            <div
                              class="macros-icn-representor d-flex align-items-center justify-content-center me-12 rounded-3 bg-extra-light-blue"
                            >
                              <i
                                class="fa-solid fa-dumbbell text-macros-blue"
                              ></i>
                            </div>
                            <span class="fw-medium text-meduim-gray"
                              >Protein</span
                            >
                          </div>
                          <!-- right -->
                          <span class="text-dark fs-20 fw-bold">${allRecipes[newVal].nutrition.protein}</span>
                        </div>
                      </div>
                      <!-- 3 -->
                      <div class="col-md-6">
                        <div
                          class="macros-details-inner bg-macros rounded-12 p-3 d-flex justify-content-between align-items-center"
                        >
                          <!-- left -->
                          <div class="macros-left d-flex align-items-center">
                            <div
                              class="macros-icn-representor d-flex align-items-center justify-content-center me-12 rounded-3 bg-extra-light-yelllow"
                            >
                              <i
                                class="fa-solid fa-wheat-awn text-macros-yellow"
                              ></i>
                            </div>
                            <span class="fw-medium text-meduim-gray"
                              >Carbohydrates</span
                            >
                          </div>
                          <!-- right -->
                          <span class="text-dark fs-20 fw-bold">${allRecipes[newVal].nutrition.carbs}</span>
                        </div>
                      </div>
                      <!-- 4 -->
                      <div class="col-md-6">
                        <div
                          class="macros-details-inner bg-macros rounded-12 p-3 d-flex justify-content-between align-items-center"
                        >
                          <!-- left -->
                          <div class="macros-left d-flex align-items-center">
                            <div
                              class="macros-icn-representor d-flex align-items-center justify-content-center me-12 rounded-3 bg-macros-red"
                            >
                              <i
                                class="fa-solid fa-droplet text-macros-red"
                              ></i>
                            </div>
                            <span class="fw-medium text-meduim-gray">Fat</span>
                          </div>
                          <!-- right -->
                          <span class="text-dark fs-20 fw-bold">${allRecipes[newVal].nutrition.fat}</span>
                        </div>
                      </div>
                      <!-- 5 -->
                      <div class="col-md-6">
                        <div
                          class="macros-details-inner bg-macros rounded-12 p-3 d-flex justify-content-between align-items-center"
                        >
                          <!-- left -->
                          <div class="macros-left d-flex align-items-center">
                            <div
                              class="macros-icn-representor d-flex align-items-center justify-content-center me-12 rounded-3 bg-extra-light-green"
                            >
                              <i
                                class="fa-solid fa-seedling text-macros-green"
                              ></i>
                            </div>
                            <span class="fw-medium text-meduim-gray"
                              >Fiber</span
                            >
                          </div>
                          <!-- right -->
                          <span class="text-dark fs-20 fw-bold">${allRecipes[newVal].nutrition.fiber}</span>
                        </div>
                      </div>
                      <!-- 6 -->
                      <div class="col-md-6">
                        <div
                          class="macros-details-inner bg-macros rounded-12 p-3 d-flex justify-content-between align-items-center"
                        >
                          <!-- left -->
                          <div class="macros-left d-flex align-items-center">
                            <div
                              class="macros-icn-representor d-flex align-items-center justify-content-center me-12 rounded-3 bg-extra-light-pink"
                            >
                              <i class="fa-solid fa-cube text-macros-pink"></i>
                            </div>
                            <span class="fw-medium text-meduim-gray"
                              >Sodium</span
                            >
                          </div>
                          <!-- right -->
                          <span class="text-dark fs-20 fw-bold">${allRecipes[newVal].nutrition.sodium}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <!-- fourth-content tab -->
                <div
                  class="tab-pane"
                  id="pills-tips"
                  role="tabpanel"
                  aria-labelledby="pills-contact-tab"
                  tabindex="0"
                >
                  <div class="chefs-tips-inner">
                    <!-- 1 -->
                    ${tipsCartona}

                  </div>
                </div>
              </div>
              <!-- *browse more random recipe btn -->
              <div class="choose-another-recipe mt-32">
                <button
                  onclick="getRandomRecipe()"
                  class="text-white btn fw-semibold rounded-12"
                >
                  <i class="fa-solid fa-rotate me-2"></i>Try Another Recipe
                </button>
              </div>
            </div>
          </div>
        </div>
    
    `
    
}

getRandomRecipe()