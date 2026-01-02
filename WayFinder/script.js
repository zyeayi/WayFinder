/* =========================================
    1. CAROUSEL & NAVIGATION LOGIC
========================================= */

const items = document.querySelectorAll('.item');
const bgContainer = document.getElementById('bg-container');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const backBtn = document.getElementById('backToHome');

// Page 2 Navigation Selectors
const body = document.body;
const exploreBtn = document.querySelector('.explore-btn');
const aboutBtn = document.querySelector('nav ul li:nth-child(2) a');
const homeBtn = document.querySelector('nav ul li:nth-child(1) a');

let currentIndex = 0;

// --- CAROUSEL FUNCTION ---
function updateCarousel() {
    if(items.length === 0) return;

    items.forEach(item => {
        item.classList.remove('active', 'prev', 'next');
    });

    let prevIndex = (currentIndex === 0) ? items.length - 1 : currentIndex - 1;
    let nextIndex = (currentIndex === items.length - 1) ? 0 : currentIndex + 1;

    items[currentIndex].classList.add('active');
    items[prevIndex].classList.add('prev');
    items[nextIndex].classList.add('next');

    const bgUrl = items[currentIndex].getAttribute('data-bg');
    if (bgUrl && bgContainer) {
        bgContainer.style.backgroundImage = `url('${bgUrl}')`;
    }
}

if(nextBtn) {
    nextBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === items.length - 1) ? 0 : currentIndex + 1;
        updateCarousel();
    });
}

if(prevBtn) {
    prevBtn.addEventListener('click', () => {
        currentIndex = (currentIndex === 0) ? items.length - 1 : currentIndex - 1;
        updateCarousel();
    });
}

if (backBtn) {
    backBtn.addEventListener('click', goToHome);
}

if(items.length > 0) updateCarousel();


/* =========================================
    UPDATED NAVIGATION & SCROLL LOGIC
========================================= */

// 1. Navigation Functions
function goToHome() {

    body.classList.remove('view-page-two');
    body.classList.remove('view-page-three');
}

function goToPageTwo() {
    // Show Page 2, ensure Page 3 is hidden
    body.classList.add('view-page-two');
    body.classList.remove('view-page-three');
}

function goToPageThree() {
    // Show Page 3

    body.classList.add('view-page-three');
}

// 2. Click Events (Buttons)
if(exploreBtn) exploreBtn.addEventListener('click', (e) => { e.preventDefault(); goToPageTwo(); });
if(aboutBtn) aboutBtn.addEventListener('click', (e) => { e.preventDefault(); goToPageTwo(); });
if(homeBtn) homeBtn.addEventListener('click', (e) => { e.preventDefault(); goToHome(); });

// Back Button on Page 3 
const backToPageTwoBtn = document.getElementById('backToPageTwo');
if(backToPageTwoBtn) {

    backToPageTwoBtn.innerText = "Back to Home"; 
    backToPageTwoBtn.addEventListener('click', goToHome);
}


// 3. Scroll Logic (Strictly Home <-> Page 3)
let isScrolling = false;

window.addEventListener('wheel', (e) => {
    if(isScrolling) return;

    if (e.deltaY > 0) { // SCROLL DOWN
        // Home -> Page 3
        if (!body.classList.contains('view-page-two') &&
            !body.classList.contains('view-page-three') &&
            !body.classList.contains('view-page-four') &&
            !body.classList.contains('view-page-five') &&
            !body.classList.contains('view-page-six')) {
            goToPageThree();
            setScrollTimeout();
        }
        // Page 3 -> Page 4
        else if (body.classList.contains('view-page-three')) {
            goToPageFour();
            setScrollTimeout();
        }
        // Page 4 -> Page 5
        else if (body.classList.contains('view-page-four')) {
            goToPageFive();
            setScrollTimeout();
        }
        // Page 5 -> Page 6
        else if (body.classList.contains('view-page-five')) {
            goToPageSix();
            setScrollTimeout();
        }
    }
    else if (e.deltaY < 0) { 
        // Page 6 -> Page 5
        if (body.classList.contains('view-page-six')) {
            goToPageFive();
            setScrollTimeout();
        }
        // Page 5 -> Page 4
        else if (body.classList.contains('view-page-five')) {
            goToPageFour();
            setScrollTimeout();
        }
        // Page 4 -> Page 3
        else if (body.classList.contains('view-page-four')) {
            goToPageThree();
            setScrollTimeout();
        }
        // Page 3 -> Home
        else if (body.classList.contains('view-page-three')) {
            goToHome();
            setScrollTimeout();
        }
    }
});


// --- HELPER FUNCTIONS ---

// UPDATE goToPageThree to cleanup
goToPageThree = function() {
    body.classList.remove('view-page-four', 'view-page-five');
    body.classList.add('view-page-three');
}

// UPDATE goToPageFour to handle coming back from Page 5
goToPageFour = function() {
    body.classList.remove('view-page-three', 'view-page-five'); // Remove 3 and 5
    body.classList.add('view-page-four');
}

goToPageFive = function() {
    body.classList.remove('view-page-four', 'view-page-six'); // Remove 3 and 5
    body.classList.add('view-page-five');
}

function goToPageFour() {
    // We REMOVE 'view-page-three' so the 'view-page-four'
    body.classList.remove('view-page-three');
    body.classList.add('view-page-four');
}

function goToPageFive() {
    body.classList.remove('view-page-four', 'view-page-six');
    body.classList.add('view-page-five');
}

function goToPageSix() {
    // We remove page-five so the CSS 'transform' for page-six takes over
    body.classList.remove('view-page-five');
    body.classList.add('view-page-six');
}


// UPDATE goToHome to cleanup all
goToHome = function() {
    body.classList.remove('view-page-three', 'view-page-four', 'view-page-five', 'view-page-six');

}

/* 2. DATA SETS*/

// --- PLACES DATA ---
const placesData = [
    {
        id: 1, name: "Burnham Park", img: "images/catburn.jpg", rating: "4.6/5", landmark: "Baguio City Hall – 3 minutes walk", 
        crowded: "Weekends and holidays, especially late afternoons.",
        bestTime: "Early mornings (5:00 AM – 8:00 AM) are perfect for a peaceful jog or quiet walk.",
        desc: "Burnham Park is one of the most relaxing places to visit in Baguio. You can enjoy boating, biking, or simply walking around the cool open space. Many locals and tourists come here to unwind and enjoy the fresh air." 
    },
    {
        id: 2, name: "Mines View Park", img: "images/catmines.jpg", rating: "4.5/5", landmark: "Good Shepherd Convent – 2 minutes walk", 
        crowded: "Mid-morning to noon (10:00 AM – 2:00 PM), when tour groups usually arrive.",
        bestTime: "Go as early as 7:00 AM to get a clear unobstructed photo on the deck.",
        desc: "Mines View Park is known for its beautiful mountain view that attracts many visitors. People love taking photos on the view deck and trying local snacks sold nearby. It’s a great place to experience Baguio’s cool and peaceful atmosphere." 
    },
    {
        id: 3, name: "Botanical Garden", img: "images/catbot.jpg", rating: "4.7/5", landmark: "Teachers Camp – 5 minutes walk", 
        crowded: "After lunch (1:00 PM – 4:00 PM) on weekends.",
        bestTime: "Late mornings on weekdays are generally quiet.",
        desc: "The Botanical Garden is filled with colorful flowers and native huts from different Cordillera tribes. Many visitors enjoy taking pictures and exploring the peaceful pathways. It’s a perfect spot for learning about nature and culture at the same time." 
    },
    {
        id: 4, name: "Wright Park & The Mansion", img: "images/catwright.jpg", rating: "4.5/5", landmark: "The Mansion Gate – right across the street", 
        crowded: "Weekends and holidays are very busy for horseback riding.",
        bestTime: "Early morning or late afternoon. Try to arrive before 9:00 AM.",
        desc: "Wright Park is famous for its long pathway and horseback riding area. Just across it is The Mansion, the official summer residence of the Philippine President. The place is great for walking, sightseeing, and taking memorable photos." 
    },
    {
        id: 5, name: "Session Road", img: "images/catsess.jpg", rating: "4.6/5", landmark: "Baguio Cathedral – 3 minutes walk", 
        crowded: "Friday nights and Sunday afternoons.",
        bestTime: "Weekday evenings are great if you want to see the lights but avoid crowds.",
        desc: "Session Road is the busiest and most lively street in Baguio. It is filled with cafés, restaurants, and shops where people can explore and eat. Many tourists like walking here at night to enjoy the cool weather and bright lights." 
    },
    {
        id: 6, name: "Camp John Hay", img: "images/catcamp.jpg", rating: "4.8/5", landmark: "The Manor Hotel – 5 minutes walk", 
        crowded: "Lunchtime and Sunday family days.",
        bestTime: "Early morning for a foggy forest experience, or late afternoon for a picnic.",
        desc: "Camp John Hay is a peaceful place with tall pine trees and wide open spaces. Visitors come here to relax, take photos, and enjoy nature. It also offers cafés, outlet stores, and walking trails for everyone to enjoy." 
    }
];

// --- RESTAURANTS DATA ---
const restaurantsData = [
    {
        id: 1, name: "Good Taste Restaurant", logo: "images/catgoodtastelogo.jpg", img: "images/catgoodtaste.jpg", rating: "4.7/5", landmark: "Burnham Park (Otek St. Branch) – 5 minutes walk",
        crowded: "Lunch (11:00 AM – 1:30 PM) and Dinner (6:00 PM – 8:00 PM).",
        bestTime: "Mid-afternoon (2:00 PM – 4:00 PM) or very late at night since they are open 24/7.",
        desc: "Good Taste is the ultimate go-to for hungry groups and families. It is famous for its massive food portions at very affordable prices—one order is often enough for 2-3 people! Their Buttered Chicken and Garlic Buttered Shrimp are legendary staples that locals and tourists keep coming back for."
    },
    {
        id: 2, name: "The Farmer’s Daughter", logo: "images/catfarmersbaguiologo.jpg", img: "images/catfarmersbaguio.jpg", rating: "4.6/5", landmark: "Tam-awan Village – right next door",
        crowded: "Lunchtime on weekends (11:30 AM – 1:30 PM).",
        bestTime: "Early lunch (10:30 AM) or an early dinner (5:00 PM) to get a seat immediately.",
        desc: "This restaurant offers an authentic taste of Cordilleran culture. Housed in a traditional cogon hut, they serve smoked meats (Pinikpikan, Kinuday) and fresh organic vegetables. It is the best place to try genuine Igorot cuisine in a rustic, cozy atmosphere."
    },
    {
        id: 3, name: "Vizco's Restaurant", logo: "images/catviscologo.png", img: "images/catvizco.jpg", rating: "4.8/5", landmark: "Baguio Cathedral / Porta Vaga Mall – 2 minutes walk",
        crowded: "Merienda time (3:00 PM – 5:00 PM) and after Sunday mass.",
        bestTime: "Early morning for breakfast (8:00 AM) or late evening if you just want dessert.",
        desc: "Vizco’s is a household name in Baguio, most famous for its Strawberry Shortcake. The cake is made with fresh local strawberries and is widely considered the best in the city. While they serve full meals, most people line up specifically to take home a box of their cakes."
    },
    {
        id: 4, name: "Lemon and Olives", logo: "images/catlemonlogo.png", img: "images/catlemon.jpg", rating: "4.5/5", landmark: "The Mansion – 10 minutes walk (Outlook Drive)",
        crowded: "Sunset and dinner time (5:30 PM – 7:30 PM) because of the view.",
        bestTime: "Lunchtime (11:00 AM) to enjoy the bright, airy interiors and the view clearly.",
        desc: "Lemon and Olives serves authentic Greek cuisine in a beautiful house overlooking the mountains. Guests love their kebabs, gyros, and Greek salads. The romantic ambiance and stunning view from the balcony make it a favorite spot for dates and special occasions."
    },
    {
        id: 5, name: "50’s Diner", logo: "images/cat50logo.png", img: "images/cat50.png", rating: "4.4/5", landmark: "Baguio Convention Center – 5 minutes walk",
        crowded: "Lunch rush (12:00 PM – 1:00 PM) and Fridays.",
        bestTime: "Late afternoon (3:00 PM) for a chill snack or early dinner.",
        desc: "Stepping into a 50's Diner feels like traveling back in time with its retro neon lights, checkered floors, and old-school music. Like Good Taste, they are known for serving huge servings that are budget-friendly. Their 'Gangsa Chicken' and milkshakes are crowd favorites."
    },
    {
        id: 6, name: "Canto Bogchi Joint", logo: "images/catbogchilogo.jpg", img: "images/catbogchi.jpg", rating: "4.7/5", landmark: "Burnham Park (Kisad Road side) – 2 minutes walk",
        crowded: "Dinner service (6:30 PM – 8:00 PM) and weekend lunches.",
        bestTime: "Late afternoon (3:30 PM – 4:30 PM). It is an awkward time for a meal, which means you can usually get a table by the window.",
        desc: "Canto is a modern restaurant famous for one specific dish: their Lomo Ribs. The ribs are grilled to perfection, tender, and served in large portions with incredible sauce. The venue has high ceilings and glass walls, making it a great dining spot that feels open and airy."
    }
];

// --- CAFES DATA ---
const cafesData = [
    {
        id: 1, 
        name: "Café by the Ruins", 
        // Logic: gridImg = Ambiance (starts with am), img = Food (no am)
        gridImg: "images/amcaferuins.jpg", 
        img: "images/amcaferuins(2).jpg", 
        rating: "4.6/5", 
        landmark: "Baguio City Hall – 4 minutes walk",
        crowded: "Breakfast service (8:00 AM – 10:00 AM) is extremely busy.",
        bestTime: "Dinner time (6:00 PM onwards). It is surprisingly peaceful.",
        desc: "Built on the remains of a World War II structure, this café is an artistic and historical landmark. They specialize in natural, slow-cooked meals using local ingredients. It is famous for its champorado, homemade breads, and the peaceful, artistic vibe that represents the soul of Baguio."
    },
    {
        id: 2, 
        name: "Arca’s Yard", 
        gridImg: "images/amarca.jpg", 
        img: "images/arcasyard.jpg", 
        rating: "4.8/5", 
        landmark: "Mines View Park – 10 minutes drive (Ambuklao Road)",
        crowded: "Sunset (4:30 PM – 6:00 PM). Everyone wants the window seats.",
        bestTime: "Opening time (9:00 AM) or early afternoon (1:00 PM).",
        desc: "Arca’s Yard is a cozy home-turned-café with a mini-library and museum. It offers one of the most stunning views of the pine-covered mountains and clouds. Visitors love their Kamote Pie and the quiet, scholarly atmosphere that makes you want to read a book and stay for hours."
    },
    {
        id: 3, 
        name: "Tsokolateria", 
        gridImg: "images/amtsoko.jpg", 
        img: "images/tsoko.jpg", 
        rating: "4.7/5", 
        landmark: "SM City Baguio – 5 minutes walk (Igorot Stairs)",
        crowded: "Merienda (3:00 PM – 5:00 PM) and late nights on weekends.",
        bestTime: "Early morning (7:00 AM – 9:00 AM). Pairs perfectly with hot chocolate.",
        desc: "As the name suggests, this place is heaven for chocolate lovers. They use native cacao tablea in almost everything—from their hot drinks to their pasta and bacon dishes. It’s a favorite spot for couples and friends who want a warm, romantic, and indulgent treat."
    },
    {
        id: 4, 
        name: "Choco-late de Batirol", 
        gridImg: "images/ambatirol.jpg", 
        img: "images/batirol.jpg", 
        rating: "4.5/5", 
        landmark: "The Manor at Camp John Hay – 10 minutes walk",
        crowded: "Weekends, especially breakfast and mid-afternoon.",
        bestTime: "Weekday mornings or right when they open (7:00 AM).",
        desc: "Located inside Camp John Hay, this garden café is famous for its traditional Filipino hot chocolate, whisked manually using a batirol. The open-air cottage setting surrounded by trees makes it the ultimate spot to experience Baguio’s cold weather while sipping something hot."
    },
    {
        id: 5, 
        name: "Hatch Coffee", 
        gridImg: "images/amhatch.jpg", 
        img: "images/hatch.jpg", 
        rating: "4.6/5", 
        landmark: "Easter College – right across the street",
        crowded: "Brunch time (10:00 AM – 1:00 PM) on Saturdays and Sundays.",
        bestTime: "Late afternoon on weekdays (3:00 PM – 5:00 PM).",
        desc: "Hatch Coffee is a hidden gem tucked away in a garden filled with plants and greenery. Known for its high-quality specialty coffee and famous burgers, it has a 'slow living' vibe that young travelers love. It’s pet-friendly and perfect for a laid-back afternoon away from the city noise."
    },
    {
        id: 6, 
        name: "Foam Coffee", 
        gridImg: "images/amfoam.jpg", 
        img: "images/foam.jpg", 
        rating: "4.5/5", 
        landmark: "Baguio City Hall / Burnham Park – 3 minutes walk",
        crowded: "Nighttime (7:00 PM – 10:00 PM), popular with students.",
        bestTime: "Morning to Lunch (8:00 AM – 12:00 PM). Bright and quiet.",
        desc: "Foam Coffee is one of the trendiest modern cafés in the city, known for its industrial K-drama aesthetic and giant glazed donuts. It offers a 24/7 caffeine fix and distinct drinks like their Horchata and Sea Salt Latte. It’s the top choice for people who want a cool, modern place to hang out."
    }
];


/* =========================================
    3. INTERFACE LOGIC (ALL LOGIC MUST BE INSIDE HERE)
========================================= */

document.addEventListener('DOMContentLoaded', () => {
    const pageTwo = document.getElementById('page-two'); 

    // --- TOP PLACES LOGIC ---
    const topPlacesBtn = document.getElementById('topPlacesBtn');
    const placesInterface = document.getElementById('places-interface');
    const placesContent = document.getElementById('places-content');
    const placesBackBtn = document.getElementById('placesBackBtn');

    if(topPlacesBtn) {
        topPlacesBtn.addEventListener('click', () => {
            if(pageTwo) pageTwo.classList.add('slide-hidden');
            if(placesInterface) {
                placesInterface.classList.remove('slide-hidden');
                placesInterface.style.display = 'flex'; 
            }
            renderPlacesGrid();
            window.scrollTo(0, 0);
        });
    }

    if(placesBackBtn) {
        placesBackBtn.addEventListener('click', () => {
            if(placesContent.classList.contains('split-view')) renderPlacesGrid();
            else closeInterface(placesInterface);
        });
    }

    // Function 1: Render Grid for Places
    function renderPlacesGrid() {
        placesContent.className = 'content-wrapper default-grid';
        placesContent.innerHTML = '';
        placesData.forEach((place, index) => {
            const card = createCard(place.name, place.img, place.rating);
            // Attach the click event separately
            card.addEventListener('click', function() {
                renderPlacesSplit(index);
            });
            placesContent.appendChild(card);
        });
    }

    // Function 2: Render Split View for Places
    function renderPlacesSplit(index) {
        // We pass 'renderPlacesSplit' as the callback so the right side knows what function to run
        renderSplitView(placesContent, placesData[index], renderPlacesSplit, placesData);
    }


    // --- TOP RESTAURANTS LOGIC ---
    const topRestBtn = document.getElementById('topRestaurantsBtn');
    const restInterface = document.getElementById('restaurants-interface');
    const restContent = document.getElementById('restaurants-content');
    const restBackBtn = document.getElementById('restaurantsBackBtn');

    if(topRestBtn) {
        topRestBtn.addEventListener('click', () => {
            if(pageTwo) pageTwo.classList.add('slide-hidden');
            if(restInterface) {
                restInterface.classList.remove('slide-hidden');
                restInterface.style.display = 'flex';
            }
            renderRestGrid();
            window.scrollTo(0, 0);
        });
    }

    if(restBackBtn) {
        restBackBtn.addEventListener('click', () => {
            if(restContent.classList.contains('split-view')) renderRestGrid();
            else closeInterface(restInterface);
        });
    }

    // Function 3: Render Grid for Restaurants
    function renderRestGrid() {
        restContent.className = 'content-wrapper default-grid';
        restContent.innerHTML = '';
        restaurantsData.forEach((place, index) => {
            // NOTE: Use LOGO for the initial grid
            const card = createCard(place.name, place.logo, place.rating);
            card.addEventListener('click', function() {
                renderRestSplit(index);
            });
            restContent.appendChild(card);
        });
    }

    // Function 4: Render Split View for Restaurants
    function renderRestSplit(index) {
        renderSplitView(restContent, restaurantsData[index], renderRestSplit, restaurantsData);
    }


    /* =========================================
    TOP CAFES LOGIC 
       ========================================= */
    const cafesBtn = document.getElementById('topCafesBtn');
    const cafesInterface = document.getElementById('cafes-interface');
    const cafesContent = document.getElementById('cafes-content');
    const cafesBackBtn = document.getElementById('cafesBackBtn');

    if(cafesBtn) {
        cafesBtn.addEventListener('click', () => {
            if(pageTwo) pageTwo.classList.add('slide-hidden');
            if(cafesInterface) {
                cafesInterface.classList.remove('slide-hidden');
                cafesInterface.style.display = 'flex'; 
            }
            renderCafesGrid();
            window.scrollTo(0, 0);
        });
    }

    if(cafesBackBtn) {
        cafesBackBtn.addEventListener('click', () => {
            if(cafesContent.classList.contains('split-view')) {
                renderCafesGrid(); // Go back to Grid
            } else {
                closeInterface(cafesInterface); // Close Section
            }
        });
    }

    // Function 5: Render Grid for Cafes )
    function renderCafesGrid() {
        cafesContent.className = 'content-wrapper default-grid';
        cafesContent.innerHTML = '';

        cafesData.forEach((place, index) => {
            // IMPORTANT: We use place.gridImg here (The Ambiance Image)
            const card = createCard(place.name, place.gridImg, place.rating);
            
            // Add click event safely
            card.addEventListener('click', function() {
                renderCafesSplit(index);
            });

            cafesContent.appendChild(card);
        });
    }

    // Function 6: Render Split View for Cafes (Uses img / "Food" image)
    function renderCafesSplit(index) {
        // We pass the standard 'img' property (Food) implicitly via the renderSplitView function
        renderSplitView(cafesContent, cafesData[index], renderCafesSplit, cafesData);
    }


    

    function closeInterface(interfaceElem) {
        interfaceElem.classList.add('slide-hidden');
        interfaceElem.style.display = '';
        if(pageTwo) pageTwo.classList.remove('slide-hidden');
    }

    // Simplified Card Creator
    function createCard(name, img, rating) {
        const card = document.createElement('div');
        card.className = 'place-card-small';
        card.innerHTML = `
            <img src="${img}" alt="${name}">
            <div class="card-info">
                <h3>${name}</h3>
                <span class="rating">⭐ ${rating}</span>
            </div>
        `;
        return card;
    }

   

function renderSplitView(container, item, renderCallback, dataArray) {
    container.className = 'content-wrapper split-view';
    container.innerHTML = '';

    // LEFT PANEL (Main Details)
   
    const left = document.createElement('div');
    left.className = 'left-panel';
    left.innerHTML = `
        <img src="${item.img}" class="large-img">
        <h2>${item.name}</h2>
        <p style="color:#FFD700; margin-bottom:10px; font-size:1.1rem;">⭐ ${item.rating}</p>
        
        <div class="info-group">
            <p><strong>Closest Landmark:</strong><br> ${item.landmark}</p>
        </div>

        <div class="peak-time-box">
            <p><strong><span style="color:#ff6b6b">Most Crowded:</span></strong> ${item.crowded}</p>
            <hr style="border: 0; border-top: 1px solid rgba(255,255,255,0.2); margin: 8px 0;">
            <p><strong><span style="color:#4ecdc4">Best Time to Visit:</span></strong> ${item.bestTime}</p>
        </div>
        
        <p class="description-text">${item.desc}</p>
    `;

   
    const right = document.createElement('div');
    right.className = 'right-panel';

    dataArray.forEach((p) => {
       
        if(p.id !== item.id) {
            
           
            const thumbnail = p.logo || p.gridImg || p.img;
           
            const card = createCard(p.name, thumbnail, p.rating);
            
           
            const trueIndex = dataArray.findIndex(x => x.id === p.id);

          
            card.addEventListener('click', function() {
                renderCallback(trueIndex);
            });
            
            right.appendChild(card);
        }
    });

    container.appendChild(left);
    container.appendChild(right);
    
   
    left.scrollTop = 0;
}

/* =========================================
   PAGE 6: REVIEWS CAROUSEL LOGIC
========================================= */

const revItems = document.querySelectorAll('.rev-item');
const revPrevBtn = document.getElementById('revPrevBtn');
const revNextBtn = document.getElementById('revNextBtn');

let currentRevIndex = 0;

function updateRevCarousel() {
    if (revItems.length === 0) return;

    // 1. Reset all classes
    revItems.forEach(item => {
        item.classList.remove('active', 'prev', 'next');
    });

    // 2. Calculate Indices (Circular)
    // Prev is current - 1 (or last item if current is 0)
    let prevIndex = (currentRevIndex === 0) ? revItems.length - 1 : currentRevIndex - 1;
    
    // Next is current + 1 (or first item if current is last)
    let nextIndex = (currentRevIndex === revItems.length - 1) ? 0 : currentRevIndex + 1;

    // 3. Add Classes
    revItems[currentRevIndex].classList.add('active');
    revItems[prevIndex].classList.add('prev');
    revItems[nextIndex].classList.add('next');
}

// Event Listeners
if (revNextBtn) {
    revNextBtn.addEventListener('click', () => {
        currentRevIndex++;
        if (currentRevIndex >= revItems.length) {
            currentRevIndex = 0;
        }
        updateRevCarousel();
    });
}

if (revPrevBtn) {
    revPrevBtn.addEventListener('click', () => {
        currentRevIndex--;
        if (currentRevIndex < 0) {
            currentRevIndex = revItems.length - 1;
        }
        updateRevCarousel();
    });
}

// Initialize on Load
updateRevCarousel();

/* =========================================
   NAVIGATION JUMP LOGIC (Feedback -> Page 6)
========================================= */
const feedbackBtn = document.getElementById('feedbackBtn');

if (feedbackBtn) {
    feedbackBtn.addEventListener('click', (e) => {
        e.preventDefault();

       
        body.classList.remove('view-page-two', 'view-page-three', 'view-page-four', 'view-page-five');

       
        body.classList.add('view-page-six');
        
       
        isScrolling = false;
    });
}






}); // <--- END OF DOMCONTENTLOADED (Everything must be above this line)

