import clsx from "clsx";
import { languages } from "./languages";
import React from "react";
import { getFarewellText, getRandomWord } from "./farewell";
import Confetti from "react-confetti";

export default function App() {
  const randomWord = () => getRandomWord();
  const [word, setWord] = React.useState(randomWord);
  const [guessedLetters, setGuessedLetters] = React.useState([]);

  function appendLetter(letter) {
    setGuessedLetters((prevLetters) =>
      prevLetters.includes(letter) ? prevLetters : [...prevLetters, letter],
    );
  }

  const lastGuessedLetter = guessedLetters[guessedLetters.length - 1];
  const wordArray = Array.from(word);

  const wrongGuessCount = guessedLetters.filter(
    (letter) => !wordArray.includes(letter),
  ).length;

  const isGameLost = wrongGuessCount >= languages.length - 1;
  const isGameWon = word
    .split("")
    .every((letter) => guessedLetters.includes(letter));

  const isGameOver = isGameLost || isGameWon;
  const sectionClass = clsx("status", {
    won: isGameWon,
    lost: isGameLost,
    farewell: !isGameOver && wrongGuessCount > 0,
  });

  const alphabets = "abcdefghijklmnopqrstuvwxyz"
    .split("")
    .map((alphabet, index) => {
      const isGuessed = guessedLetters.includes(alphabet);
      const isCorrect = isGuessed && word.toLowerCase().includes(alphabet);
      const isIncorrect = isGuessed && !word.toLowerCase().includes(alphabet);
      const className = clsx({
        alphabet: !isGuessed,
        correct: isCorrect,
        wrong: isIncorrect,
      });
      return (
        <button
          key={index}
          className={className}
          onClick={() => appendLetter(alphabet)}
          aria-disabled={guessedLetters.includes(alphabet)}
          disabled={isGameOver}
          aria-label={`Letter ${alphabet}`}
        >
          {alphabet.toUpperCase()}
        </button>
      );
    });

  const letters = wordArray.map((letter, index) => {
    const shouldRevealLetter = isGameLost || guessedLetters.includes(letter);
    const letterClassName = clsx(
      "letter",
      isGameLost && !guessedLetters.includes(letter) && "missed-letter",
    );
    return (
      <span key={index} className={letterClassName}>
        {shouldRevealLetter ? letter.toUpperCase() : ""}
      </span>
    );
  });

  const langs = languages.map((lang, index) => {
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color,
    };
    return (
      <span
        className={wrongGuessCount > index ? "chip lost" : "chip"}
        key={lang.name}
        style={styles}
      >
        {lang.name}
      </span>
    );
  });

  function runNewGame() {
    setGuessedLetters([]);
    setWord(() => getRandomWord());
  }

  return (
    <main>
      {isGameWon && <Confetti />}
      <header>
        <h1>Assembly Endgame</h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>
      <section aria-live="polite" role="status" className={sectionClass}>
        {!isGameOver &&
          wrongGuessCount > 0 &&
          wrongGuessCount < languages.length - 1 && (
            <p>{getFarewellText(languages[wrongGuessCount - 1].name)}</p>
          )}
        {isGameWon && (
          <>
            <h2>You Win!</h2>
            <p>Well Done.</p>
          </>
        )}
        {isGameLost && (
          <>
            <h2>Game Over!</h2>
            <p>You lose! Better start learning Assembly.</p>
          </>
        )}
      </section>
      <section className="languages">{langs}</section>
      <section className="word">{letters}</section>
      <section className="sr-only" aria-live="polite" role="status">
        <p>
          {word.includes(lastGuessedLetter)
            ? `Correct! The letter ${lastGuessedLetter} is in the word.`
            : `Sorry, the letter ${lastGuessedLetter} is not in the word.`}
          You have {languages.length - 1} attempts left.
        </p>
        <p>
          Current word:{" "}
          {word
            .split("")
            .map((letter) =>
              guessedLetters.includes(letter) ? letter + "." : "blank.",
            )
            .join(" ")}
        </p>
      </section>

      <section className="alphabets">{alphabets}</section>
      {isGameOver && (
        <button className="new-game" onClick={runNewGame}>
          New Game
        </button>
      )}
    </main>
  );
}
