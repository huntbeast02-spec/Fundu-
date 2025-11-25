import React, { useState } from "react";
import { motion } from "framer-motion";

// Single-file React component (Tailwind CSS required in your project).

export default function RasmalaiSite() {
  const [activePage, setActivePage] = useState("home");

  const floatingHearts = Array.from({ length: 12 });

  const shayariList = [
    "तुम्हें देखूँ तो लगता है, यही है मेरी दुनिया 🌙",
    "तेरी मुस्कान से रोशन है मेरी हर सुबह और हर शाम ✨",
    "दिल करता है तुम्हें रोज़ बस आते जाते देखता रहूँ 💞",
    "मेरी हर धड़कन में बस तुम ही तुम हो ❤️",
    "तू रूठे तो दिल उदास, तू हँसे तो पूरा जहान खास 🥺💖"
  ];

  return (
    <div className=\"min-h-screen bg-gradient-to-b" style={{ position: 'relative', overflow: 'hidden' }} from-pink-50 via-rose-50 to-yellow-50 font-sans">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Pacifico&family=Inter:wght@300;400;600&display=swap');`}</style>

      {/* FLOATING HEARTS */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingHearts.map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl"
            initial={{ y: '100vh', x: Math.random() * 100 + 'vw', opacity: 0 }}
            animate={{ y: '-10vh', opacity: [0, 1, 1, 0] }}
            transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, delay: Math.random() * 3 }}
          >
            💖
          </motion.div>
        ))}
      </div>

      <header className="py-6 px-6 flex items-center justify-between max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl flex items-center gap-2">
          <span style={{ fontFamily: 'Pacifico, cursive' }} className="text-4xl md:text-5xl text-rose-600">Rasmalai</span>
          <span className="ml-2 text-sm md:text-lg text-slate-500">— for Betuuu & Goluuuuuuu 💖</span>
        </h1>

        {/* NAV */}
        <div className="flex gap-2">
          <button onClick={() => setActivePage("home")} className="px-4 py-2 bg-rose-100 rounded-full text-sm">Home</button>
          <button onClick={() => setActivePage("songs")} className="px-4 py-2 bg-rose-100 rounded-full text-sm">🎶 Songs</button>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6">

        {/* HOME PAGE */}
        {activePage === "home" && (
          <>
            {/* LOGIN SCREEN */}
            <section className="bg-white shadow-2xl rounded-3xl p-8 md:p-12 text-center">
              <h2 className="text-3xl md:text-5xl font-bold text-rose-600" style={{ fontFamily: 'Pacifico, cursive' }}>
                Hey Betuuu 💕
              </h2>
              <p className="mt-2 text-slate-600">Secret website only for you</p>

              <div className="mt-8 max-w-sm mx-auto">
                <div className="p-6 bg-rose-50 rounded-2xl shadow-inner">
                  <p className="text-sm text-slate-600 mb-3">Enter the secret password</p>
                  <input
                    id="password"
                    type="password"
                    placeholder="Type here..."
                    className="w-full px-4 py-3 rounded-xl border text-center"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        const val = e.currentTarget.value;
                        const box = document.getElementById('secret-area');
                        const error = document.getElementById('error-msg');
                        if (val.toLowerCase() === 'golu') {
                          const confetti = document.getElementById('confetti');
                          confetti.classList.remove('hidden');
                          box.classList.remove('hidden');
                          error.classList.add('hidden');
                        } else {
                          error.classList.remove('hidden');
                        }
                      }
                    }}
                  />
                  <p id="error-msg" className="hidden mt-3 text-sm text-red-500">Wrong password 😛 try again</p>
                </div>
              </div>
            </section>

            {/* SECRET FUN AREA */}
            <div id="confetti" className="hidden absolute inset-0 pointer-events-none z-50">
            {Array.from({length: 30}).map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-xl"
                initial={{ y: -20, x: Math.random() * window.innerWidth, opacity: 0 }}
                animate={{ y: window.innerHeight + 20, opacity: [1,1,0] }}
                transition={{ duration: 2 + Math.random() * 2 }}
              >
                🎉
              </motion.div>
            ))}
          </div>

          <section id="secret-area" className="hidden mt-10 bg-gradient-to-br from-pink-50 to-amber-50 rounded-3xl p-8 text-center shadow-xl">
              <h3 className="text-3xl font-bold text-rose-600" style={{ fontFamily: 'Pacifico, cursive' }}>
                Welcome Goluuuuuuu 💖
              </h3>
              <p className="mt-3 text-slate-700">You unlocked my heart's website 😌💗</p>

              <div className="mt-8 grid md:grid-cols-2 gap-6">
                {/* Surprise Messages */}
                <div className="p-6 bg-white rounded-2xl shadow-md">
                  <h4 className="text-xl font-semibold">💌 Surprise Messages</h4>
                  <p className="mt-2 text-slate-600">Click the button for cute messages</p>
                  <button
                    onClick={() => {
                      const msgs = [
                        "You are my favorite person 💕",
                        "I smile like an idiot because of you 🥺",
                        "Forever and always 💖",
                        "Betuuu + Goluuuuuuu = ❤️"
                      ];
                      alert(msgs[Math.floor(Math.random() * msgs.length)]);
                    }}
                    className="mt-3 bg-rose-500 text-white px-5 py-2 rounded-full"
                  >
                    Click me 😳✨
                  </button>
                </div>

                {/* Love Meter */}
                <div className="p-6 bg-white rounded-2xl shadow-md">
                  <h4 className="text-xl font-semibold">❤️ Love Meter</h4>
                  <p className="mt-2 text-slate-600">Click to see our love power</p>
                  <button
                    onClick={() => {
                      const meter = document.getElementById('love-meter');
                      meter.textContent = Math.floor(90 + Math.random() * 10) + '%';
                    }}
                    className="mt-3 bg-pink-500 text-white px-5 py-2 rounded-full"
                  >
                    Check 💗
                  </button>
                  <div id="love-meter" className="mt-4 text-3xl font-bold text-rose-600">0%</div>
                </div>
              </div>

              {/* SHAYARI SECTION */}
              <div className="mt-10 p-6 bg-white rounded-2xl shadow-md">
                <h4 className=\"text-2xl font-semibold text-rose-600\">💌 Secret Envelope</h4>
            <p className=\"mt-2 text-slate-600\">Tap the envelope to open your surprise</p>

            <div
              onClick={() => {
                const msg = document.getElementById('envelope-msg');
                msg.classList.toggle('hidden');
              }}
              className=\"mt-6 mx-auto w-24 h-16 bg-rose-200 rounded-lg cursor-pointer flex items-center justify-center shadow-lg hover:scale-110 transition\"
            >
              📩
            </div>

            <p id=\"envelope-msg\" className=\"hidden mt-4 text-lg text-rose-600 font-semibold\">
              You are my favorite notification, forever 💖
            </p>

            <h4 className=\"text-2xl font-semibold text-rose-600 mt-10\">🌹 Romantic Hindi Shayari</h4>
                <p id="shayari-text" className="mt-4 text-lg text-slate-700">
                  तुम्हें देखूँ तो लगता है, यही है मेरी दुनिया 🌙
                </p>
                <button
                  onClick={() => {
                    const text = document.getElementById('shayari-text');
                    const random = shayariList[Math.floor(Math.random() * shayariList.length)];
                    text.textContent = random;
                  }}
                  className="mt-4 bg-rose-500 text-white px-5 py-2 rounded-full"
                >
                  New Shayari 💕
                </button>
              </div>
            </section>
          </>
        )}

        {/* SONGS PAGE */}
        {activePage === "songs" && (
          <section className="bg-white shadow-2xl rounded-3xl p-8 md:p-12 text-center">
            <h2 className="text-4xl font-bold text-rose-600" style={{ fontFamily: 'Pacifico, cursive' }}>
              🎶 Our Songs
            </h2>
            <p className="mt-2 text-slate-600">Songs that remind me of you 💕</p>

            <div className="mt-10 grid gap-6">
              <div className="p-6 bg-rose-50 rounded-2xl shadow-inner">
                <h3 className="text-2xl font-semibold">🎵 Finding Her</h3>
                <p className="mt-2 text-slate-600">Whenever I hear this, I think of you 💗</p>
              </div>

              <div className="p-6 bg-rose-50 rounded-2xl shadow-inner">
                <h3 className="text-2xl font-semibold">🎵 Pal Pal</h3>
                <p className="mt-2 text-slate-600">Every pal pal feels special with you 🥺✨</p>
              </div>

              <div className="p-6 bg-rose-50 rounded-2xl shadow-inner">
                <h3 className="text-2xl font-semibold">🎵 Wishes</h3>
                <p className="mt-2 text-slate-600">All my wishes have your name in them 💞</p>
              </div>
            </div>

            <button
              onClick={() => setActivePage("home")}
              className="mt-10 bg-rose-500 text-white px-6 py-3 rounded-full"
            >
              ⬅ Back to Home
            </button>
          </section>
        )}

      </main>

      <footer className="mt-12 py-6 text-center text-slate-600">
        Made with ❤️ for Betuuu & Goluuuuuuu
      </footer>
    </div>
  );
}
