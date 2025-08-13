"use client";
import { useEffect, useState, useRef } from "react";
import { cn } from "@/lib/utils";
interface WritingTextProps {
  text: string;
}

export function WritingText({ text }: WritingTextProps) {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let currentText = "";
    let currentIndex = 0;
    let timeout: NodeJS.Timeout;

    const type = () => {
      if (currentIndex < text.length) {
        currentText += text[currentIndex];
        setDisplayText(currentText);
        currentIndex++;
        timeout = setTimeout(type, 100); // Adjust typing speed here
      } else {
        setIsTyping(false);
      }
    };

    if (isTyping) {
      type();
    }

    return () => clearTimeout(timeout);
  }, [text, isTyping]);

  return (
    <div
      ref={textRef}
      className={cn(
        "relative inline-block text-2xl font-bold text-white",
        "after:absolute after:inset-y-0 after:right-0 after:w-1 after:bg-white after:animate-blink"
      )}
    >
      {displayText}
    </div>
  );
}

// Add the following to your globals.css to make the blink animation work
/*
@keyframes blink {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0;
  }
}

.animate-blink {
  animation: blink 1s step-end infinite;
}
*/