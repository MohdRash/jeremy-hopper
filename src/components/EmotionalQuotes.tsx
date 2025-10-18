import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';

const quotes = [
  {
    text: "Every person is a story waiting to be told, a memory waiting to be cherished.",
    author: "Unknown"
  },
  {
    text: "In the depths of solitude, we discover the strength we never knew we had.",
    author: "Jeremy's Journey"
  },
  {
    text: "To exist is to matter. To be remembered is to live forever.",
    author: "Life's Truth"
  },
  {
    text: "The loneliest moment in someone's life is when they are watching their whole world fall apart, and all they can do is stare blankly.",
    author: "F. Scott Fitzgerald"
  }
];

export default function EmotionalQuotes() {
  const [currentQuote, setCurrentQuote] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentQuote((prev) => (prev + 1) % quotes.length);
        setIsVisible(true);
      }, 500);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed bottom-24 left-8 z-40 max-w-md hidden lg:block">
      <div
        className={`bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-md rounded-2xl p-6 border border-amber-400/30 shadow-2xl transition-all duration-500 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
        }`}
      >
        <div className="flex items-start gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center flex-shrink-0">
            <Quote className="w-5 h-5 text-white" />
          </div>
          <div className="space-y-2">
            <p className="text-slate-200 text-sm leading-relaxed italic">
              "{quotes[currentQuote].text}"
            </p>
            <p className="text-amber-400/80 text-xs">
              — {quotes[currentQuote].author}
            </p>
          </div>
        </div>
        <div className="flex gap-2 mt-4 justify-center">
          {quotes.map((_, index) => (
            <div
              key={index}
              className={`h-1 rounded-full transition-all duration-300 ${
                index === currentQuote
                  ? 'w-8 bg-amber-400'
                  : 'w-2 bg-slate-600'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
