
"use client";

import { useState } from "react";

export default function Home() {
  const [surprise, setSurprise] = useState(false);

  return (
    <main className="birthday">
      <div className="stars">✦　 ✧　　 ✦　　✧</div>

      <div className="content">
        <div className="eyebrow">
          ✨ A SPECIAL DAY FOR YOU, THE LEGEND MR. ABHAY✨
        </div>

        <div className="cake">🎂</div>

        <h1>
          Happy Birthday,
          <span> Abhay!</span>
        </h1>

        <p className="subtitle">
          Another year. Another adventure.
          <br />
          And a whole universe of possibilities. their are infinite chances until you are alive.
        </p>

        <div className="divider">
          <span>✦</span>
        </div>

        <p className="message">
          May your days be filled with laughter,
          your dreams turn into reality, and
          your journey be nothing short of extraordinary.
        </p>

        <button
          onClick={() => setSurprise(!surprise)}
        >
          {surprise ? "Hide Surprise ✨" : "Open Your Surprise 🎁"}
        </button>

        {surprise && (
          <div className="surprise">
            <h2>Keep shining, Abhay THE LEGNED! 🌟</h2>
            <p>
              The best chapters of your story
              are still waiting to be written.
              Make this year unforgettable!
            </p>
          </div>
        )}

        <div className="footer">
          MADE WITH ❤️ JUST FOR YOU
        </div>
      </div>

      <div className="balloon b1">🎈</div>
      <div className="balloon b2">🎈</div>
      <div className="balloon b3">🎈</div>
      <div className="balloon b4">🎈</div>
    </main>
  );
}
