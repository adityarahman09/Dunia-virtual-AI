import React, { useState, useEffect } from 'react';

interface TypewriterProps {
  text: string;
  speed?: number;
}

const Typewriter: React.FC<TypewriterProps> = ({ text, speed = 20 }) => {
  const [displayLength, setDisplayLength] = useState(0);

  useEffect(() => {
    // Reset jika text berubah (pesan baru)
    setDisplayLength(0);
    
    if (!text) return;

    const timer = setInterval(() => {
      setDisplayLength((prev) => {
        if (prev < text.length) {
          return prev + 1;
        }
        clearInterval(timer);
        return prev;
      });
    }, speed);

    return () => clearInterval(timer);
  }, [text, speed]);

  // Menggunakan slice memastikan kita mengambil substring dari 0 sampai index saat ini
  // Ini mencegah huruf 'lompat' atau hilang karena lag rendering
  return <span>{text.slice(0, displayLength)}</span>;
};

export default Typewriter;