document.addEventListener('DOMContentLoaded', () => {
    // Vocabulary data
    const flashcards = [
        { word: 'Hola', translation: 'Hello' },
        { word: 'Adiós', translation: 'Goodbye' },
        { word: 'Gracias', translation: 'Thank you' },
        { word: 'Por favor', translation: 'Please' },
        { word: 'De nada', translation: 'You\'re welcome' },
        { word: 'Sí', translation: 'Yes' },
        { word: 'No', translation: 'No' },
        { word: 'Lo siento', translation: 'I am sorry' }
    ];

    let currentCardIndex = 0;

    // DOM elements
    const flashcard = document.getElementById('flashcard');
    const wordElement = document.getElementById('word');
    const translationElement = document.getElementById('translation');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    // Function to update the content of the flashcard
    function updateCardContent() {
        const currentCard = flashcards[currentCardIndex];
        wordElement.textContent = currentCard.word;
        translationElement.textContent = currentCard.translation;
        flashcard.classList.remove('flipped'); // Ensure card is not flipped when content changes
    }

    // Event listener for flipping the card
    flashcard.addEventListener('click', () => {
        flashcard.classList.toggle('flipped');
    });

    // Event listener for the "Next" button
    nextBtn.addEventListener('click', () => {
        currentCardIndex = (currentCardIndex + 1) % flashcards.length;
        updateCardContent();
    });

    // Event listener for the "Previous" button
    prevBtn.addEventListener('click', () => {
        currentCardIndex = (currentCardIndex - 1 + flashcards.length) % flashcards.length;
        updateCardContent();
    });

    // Initial card display
    updateCardContent();
});