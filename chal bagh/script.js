// --- 1. Dynamic Story Addition ---

document.getElementById('story-form').addEventListener('submit', function(event) {
    // Default form submission ko roko (taaki page reload na ho)
    event.preventDefault();

    // Form se data lo
    const title = document.getElementById('story-title').value;
    const content = document.getElementById('story-content').value;

    if (title && content) {
        // Nayi Kahani ka HTML structure banao
        const newStoryHTML = `
            <article class="story-post">
                <h3>${title}</h3>
                <p class="story-text">${content}</p>
                <p style="font-size: 0.8em; color: #999;">- Naya Submit Kiya Gaya Anubhav</p>
            </article>
        `;

        // Is nayi kahani ko stories container ke shuruat (top) mein jodo
        const storiesContainer = document.getElementById('stories-container');
        storiesContainer.insertAdjacentHTML('afterbegin', newStoryHTML);

        // Form ko khali karo
        document.getElementById('story-form').reset();
        
        // Chota sa confirmation message
        alert('Aapki Kahani safaltapoorvak (successfully) bhej di gayi hai! Ab darr aur badhega.');
    } else {
        alert('Kripya Kahani ka Naam aur Content dono bharein.');
    }
});


// --- 2. Interactive Header Warning ---

document.getElementById('main-header').addEventListener('click', function() {
    // Header par click karne par yeh message dikhao
    alert('🚨 CHAL BAGH! Tune kyu click kiya? Abhi bhoot aa jayega! 🚨');
});

// --- 3. Initial Stories Array (for more content) ---
const initialStories = [
    { title: "Hostel Ki Teesari Manzil", content: "Raat 3 baje toilet jaane ke liye utha. Wahan koi ladki gaana gaa rahi thi. Jab darwaza khola to koi nahi tha, sirf paani tapakne ki awaaz thi, jabki taps band the." },
    { title: "Daadi Ka Kamra", content: "Jab se daadi guzri, unke kamre se ghunghroo ki awaaz aati hai. Ek din himmat karke dekha, to unka puraani tasveer hil rahi thi aur uske neeche ek kaala saaya tha." }
];

// Shuruati kahaniyan load karo
function loadInitialStories() {
    const storiesContainer = document.getElementById('stories-container');
    
    initialStories.forEach(story => {
        const storyHTML = `
            <article class="story-post">
                <h3>${story.title}</h3>
                <p class="story-text">${story.content}</p>
            </article>
        `;
        storiesContainer.insertAdjacentHTML('beforeend', storyHTML);
    });
}

// Page load hone par stories load karo
loadInitialStories();