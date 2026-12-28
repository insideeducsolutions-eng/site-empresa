import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const words = [
  { article: "a", word: "educação" },
  { article: "a", word: "tecnologia" },
  { article: "a", word: "inovação" },
  { article: "o", word: "aprendizado" },
  { article: "o", word: "futuro" },
];

export default function TypewriterText() {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  const { article, word } = words[wordIndex];

  useEffect(() => {
    const timeout = deleting ? 40 : 80;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (charIndex < word.length) {
          setCharIndex(charIndex + 1);
        } else {
          setTimeout(() => setDeleting(true), 1500);
        }
      } else {
        if (charIndex > 0) {
          setCharIndex(charIndex - 1);
        } else {
          setDeleting(false);
          setWordIndex((wordIndex + 1) % words.length);
        }
      }
    }, timeout);

    return () => clearTimeout(timer);
  }, [charIndex, deleting, wordIndex, word]);

  return (
    <>
      Transformando {article}<br />
      <span className="text-primary text-glow">
        {word.slice(0, charIndex)}
        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
          className="inline-block w-[3px] h-[0.9em] bg-primary ml-1 align-middle"
        />
      </span>
    </>
  );
}
