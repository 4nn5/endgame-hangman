import { languages } from "./languages";
import React from "react";

export default function App() {
  const [word] = React.useState("REACT");

  const alphabets = "abcdefghijklmnopqrstuvwxyz"
    .split("")
    .map((alphabet, index) => {
      return (
        <span key={index} className="alphabet">
          {alphabet.toUpperCase()}
        </span>
      );
    });

  const wordArray = Array.from(word);
  const letters = wordArray.map((letter, index) => {
    return (
      <span key={index} className="letter">
        {letter.toUpperCase()}
      </span>
    );
  });

  const langs = languages.map((lang) => {
    const styles = {
      backgroundColor: lang.backgroundColor,
      color: lang.color,
    };
    return (
      <span className="chip" key={lang.name} style={styles}>
        {lang.name}
      </span>
    );
  });
  return (
    <main>
      <header>
        <h1>Assembly Endgame</h1>
        <p>
          Guess the word within 8 attempts to keep the programming world safe
          from Assembly!
        </p>
      </header>
      <section className="status">
        <h2>You Win!</h2>
        <p>Well Done</p>
      </section>
      <section className="languages">{langs}</section>
      <section className="word">{letters}</section>
      <section className="alphabets">{alphabets}</section>
    </main>
  );
}
