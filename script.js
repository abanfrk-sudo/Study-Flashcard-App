// Get the input fields and button from the HTML
const questionInput = document.getElementById('question-input');
const answerInput = document.getElementById('answer-input');
const addButton = document.getElementById('add-button');
const flashcardsContainer = document.querySelector('.flashcards-container');

// Array to store all flashcards
let flashcards = [];

// Key name for localStorage
const STORAGE_KEY = 'study-flashcards';

// Function to create a flashcard element
function createFlashcardElement(flashcard) {
    // Create the main card container
    const card = document.createElement('div');
    card.className = 'flashcard';
    card.dataset.id = flashcard.id;
    
    // Create the inner wrapper (for flip animation)
    const cardInner = document.createElement('div');
    cardInner.className = 'flashcard-inner';
    
    // Create the front of the card (question)
    const cardFront = document.createElement('div');
    cardFront.className = 'flashcard-front';
    cardFront.textContent = flashcard.question;
    
    // Create the back of the card (answer)
    const cardBack = document.createElement('div');
    cardBack.className = 'flashcard-back';
    cardBack.textContent = flashcard.answer;
    
    // Create the delete button
    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '×';
    
    // Add delete button to the front of the card
    cardFront.appendChild(deleteButton);
    
    // Add front and back to the inner wrapper
    cardInner.appendChild(cardFront);
    cardInner.appendChild(cardBack);
    
    // Add the inner wrapper to the main card
    card.appendChild(cardInner);
    
    // Add click event to flip the card
    card.addEventListener('click', function(e) {
        // Don't flip if the delete button was clicked
        if (e.target === deleteButton) {
            return;
        }
        card.classList.toggle('flipped');
    });
    
    // Add click event to delete the card
    deleteButton.addEventListener('click', function(e) {
        // Stop the event from bubbling up to the card
        e.stopPropagation();
        deleteFlashcard(flashcard.id);
    });
    
    return card;
}

// Function to add a new flashcard
function addFlashcard() {
    // Get the text from the input fields
    const question = questionInput.value.trim();
    const answer = answerInput.value.trim();
    
    // Check if both fields have text
    if (question === '' || answer === '') {
        alert('Please enter both a question and an answer!');
        return;
    }
    
    // Create a new flashcard object
    const flashcard = {
        id: Date.now(), // Use timestamp as unique ID
        question: question,
        answer: answer
    };
    
    // Add to our array
    flashcards.push(flashcard);
    
    // Create the HTML element and add it to the page
    const cardElement = createFlashcardElement(flashcard);
    flashcardsContainer.appendChild(cardElement);
    
    // Save to localStorage
    saveFlashcards();
    
    // Clear the input fields
    questionInput.value = '';
    answerInput.value = '';
    
    // Focus back on the question input for easy adding
    questionInput.focus();
}

// Function to delete a flashcard
function deleteFlashcard(id) {
    // Remove from the array
    flashcards = flashcards.filter(card => card.id !== id);
    
    // Remove from the page
    const cardElement = document.querySelector(`.flashcard[data-id="${id}"]`);
    if (cardElement) {
        cardElement.remove();
    }
    
    // Save to localStorage
    saveFlashcards();
}

// Function to save flashcards to localStorage
function saveFlashcards() {
    // Convert array to JSON string and save
    localStorage.setItem(STORAGE_KEY, JSON.stringify(flashcards));
}

// Function to load flashcards from localStorage
function loadFlashcards() {
    // Get the saved data from localStorage
    const savedData = localStorage.getItem(STORAGE_KEY);
    
    // Check if there's any saved data
    if (savedData) {
        // Convert JSON string back to array
        flashcards = JSON.parse(savedData);
        // Display the loaded flashcards
        displayFlashcards();
    }
}

// Function to display all flashcards
function displayFlashcards() {
    // Clear the container
    flashcardsContainer.innerHTML = '';
    
    // Add each flashcard to the page
    flashcards.forEach(flashcard => {
        const cardElement = createFlashcardElement(flashcard);
        flashcardsContainer.appendChild(cardElement);
    });
}

// Add click event listener to the add button
addButton.addEventListener('click', addFlashcard);

// Allow pressing Enter to add a card
questionInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        answerInput.focus();
    }
});

answerInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addFlashcard();
    }
});

// Load flashcards when the page first loads
loadFlashcards();
