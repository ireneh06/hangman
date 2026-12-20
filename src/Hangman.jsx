import React, { useState, useEffect } from 'react';
import words from './words.js';

function Game() {
    const [word, setWord] = useState('');
    const [guessedLetters, setGuessedLetters] = useState([]);
    const [wrongLetters, setWrongLetters] = useState([]);
    const [gameOver, setGameOver] = useState(false);
    const [won, setWon] = useState(false);

    // Select a random word
    useEffect(() => {
        const randomWord = words[Math.floor(Math.random() * words.length)];
        setWord(randomWord);
    }, []);


    const guessLetter = (letter) => {
        if (gameOver) return;

        const upperLetter = letter.toUpperCase();
        if (!guessedLetters.includes(upperLetter) && !wrongLetters.includes(upperLetter)) {
            if (word.includes(upperLetter)) {
                setGuessedLetters([...guessedLetters, upperLetter]);
            } else {
                setWrongLetters([...wrongLetters, upperLetter]);
            }
        }
    };

    // Event listener for keyboard input
    useEffect(() => {
        const handleKeyDown = (event) => {
            const key = event.key.toUpperCase();
            if (key >= 'A' && key <= 'Z') {
                guessLetter(key);
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [gameOver, guessedLetters, wrongLetters, word]);  // Dependencies added to ensure the latest state is used

    // Check for win or lose condition
    useEffect(() => {
        if (word && word.split('').every(letter => guessedLetters.includes(letter))) {
            setWon(true);
            setGameOver(true);
        } else if (wrongLetters.length >= 8) {
            setGameOver(true);
        }
    }, [guessedLetters, wrongLetters, word]);

    // Display the word with underscores for unguessed letters
    const displayWord = word.split('').map(letter =>
        guessedLetters.includes(letter) ? letter : '_'
    ).join(' ');

    // Reset the game
    const resetGame = () => {
        const randomWord = words[Math.floor(Math.random() * words.length)];
        setWord(randomWord);
        setGuessedLetters([]);
        setWrongLetters([]);
        setGameOver(false);
        setWon(false);
    };

    // Generate the alphabet buttons
    const alphabet = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

    return (
        <div className="hangman-container">
            <div className="hangman-image">
                <img
                    src={`src/images/step${wrongLetters.length + 1}.jpg`}
                    alt={`Hangman Schritt ${wrongLetters.length + 1}`}
                />
            </div>
            <div className="word-display">
                <p>{displayWord}</p>
            </div>
            <div className="alphabet">
                {alphabet.map(letter => (
                    <button
                        key={letter}
                        onClick={() => guessLetter(letter)}
                        disabled={guessedLetters.includes(letter) || wrongLetters.includes(letter) || gameOver}
                        className="letter-button"
                    >
                        {letter}
                    </button>
                ))}
            </div>
            <div className="guessed-letters">
                <p>Falsche Buchstaben: {wrongLetters.join(', ')}</p>
            </div>
            {gameOver && (
                <div className="game-over">
                    <p className={won ? 'win' : 'lose'}>
                        {won ? 'Gewonnen!' : `Verloren! Das Wort war: ${word}`}
                    </p>
                    <button onClick={resetGame} className="reset-button">Neues Spiel</button>
                </div>
            )}
        </div>
    );
}

export default Game;