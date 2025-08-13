"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

export default function FooterSection() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      setStatus("error");
      return;
    }
    setStatus("success");
    setEmail("");
  };

  return (
    <footer className="bg-black text-white pt-16 pb-8 px-6">
      <div className="max-w-6xl mx-auto space-y-12">
        
        {/* Mission & CTA */}
        <div className="text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-bold">Our Mission</h2>
          <p className="max-w-2xl mx-auto text-gray-300 text-base sm:text-lg leading-relaxed">
            We believe in a future where AI serves people, not replaces them. 
            Our mission is to help individuals regain control over their digital 
            life — reducing dependency, boosting focus, and making technology 
            truly human-centered.
          </p>

          {/* CTA Form */}
          
          <p className="text-white/70 text-base">
            Join the waitlist to get early access to HumanMode.
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto w-full max-w-md flex flex-col sm:flex-row items-stretch gap-3 mt-6"
            noValidate
          >
            <input
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status !== "idle") setStatus("idle");
              }}
              className="w-full sm:flex-1 rounded-full bg-white/10 border border-white/20 px-5 py-4
                         text-white placeholder-white/60 outline-none focus:ring-2 focus:ring-white/40 focus:border-white/40"
              aria-label="Email address"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-black font-semibold
                         px-6 py-4 transition hover:bg-gray-100 active:scale-[0.98] focus:outline-none
                         focus-visible:ring-2 focus-visible:ring-white/40"
              aria-label="Join the waitlist"
            >
              Join Waitlist
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Status messages */}
          {status === "error" && (
            <p className="text-red-400 text-sm">Please enter a valid email.</p>
          )}
          {status === "success" && (
            <p className="text-emerald-400 text-sm">Thanks — you're on the list!</p>
          )}

          <p className="text-white/40 text-xs mt-2">
            We’ll never share your email. Unsubscribe anytime.
          </p>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center text-gray-400 text-sm gap-4">
          <p>© {new Date().getFullYear()} HumanMode. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
