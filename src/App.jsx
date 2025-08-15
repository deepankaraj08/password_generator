import { useCallback, useEffect, useRef, useState } from "react";

function App() {
  const [length, setLength] = useState(12);
  const [numAllowed, setNumAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");
  const [displayPassword, setDisplayPassword] = useState("");
  const [toast, setToast] = useState(false);
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%&?";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length);
      pass += str.charAt(char);
    }

    setPassword(pass);
  }, [length, numAllowed, charAllowed]);

  // Animated typing effect for password
  useEffect(() => {
    let i = 0;
    setDisplayPassword("");
    const interval = setInterval(() => {
      setDisplayPassword((prev) => prev + password.charAt(i));
      i++;
      if (i >= password.length) clearInterval(interval);
    }, 40); // typing speed
    return () => clearInterval(interval);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numAllowed, charAllowed, passwordGenerator]);

  const copyPasswordToClipboard = useCallback(() => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 99);
    setToast(true);
    setTimeout(() => setToast(false), 1500);
  }, [password]);

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-orange-400 flex items-center justify-center px-4">
      <div className="w-full max-w-md mx-auto p-6 rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 shadow-2xl transition-all duration-300 hover:scale-[1.02]">
        <h1 className="text-3xl font-extrabold text-center text-white mb-6 tracking-wide drop-shadow-lg">
          🔐 Password Generator
        </h1>

        <div className="flex items-center rounded-xl overflow-hidden bg-gray-800/70 shadow-inner mb-6 border border-gray-700 focus-within:ring-2 focus-within:ring-orange-400 transition-all duration-300">
          <input
            className="w-full px-4 py-3 text-white bg-transparent outline-none placeholder-gray-400 tracking-wider"
            type="text"
            value={displayPassword}
            placeholder="Generated password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 active:scale-95 transition-all duration-200 px-4 py-3 text-white text-sm font-bold rounded-r-xl shadow-md focus:outline-none focus:ring-2 focus:ring-pink-400"
          >
            Copy
          </button>
        </div>

        <div className="flex flex-col gap-y-5 text-sm">
          <div className="flex items-center justify-between gap-x-4">
            <label className="text-white font-medium">Length: {length}</label>
            <input
              type="range"
              min={4}
              max={50}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-full accent-orange-500 cursor-pointer"
            />
          </div>

          <div className="flex items-center gap-x-3">
            <input
              type="checkbox"
              checked={numAllowed}
              id="number_input"
              onChange={() => setNumAllowed((prev) => !prev)}
              className="accent-orange-500 cursor-pointer w-4 h-4"
            />
            <label htmlFor="number_input" className="text-white font-medium">
              Include Numbers
            </label>
          </div>

          <div className="flex items-center gap-x-3">
            <input
              type="checkbox"
              checked={charAllowed}
              id="char_input"
              onChange={() => setCharAllowed((prev) => !prev)}
              className="accent-orange-500 cursor-pointer w-4 h-4"
            />
            <label htmlFor="char_input" className="text-white font-medium">
              Include Special Characters
            </label>
          </div>

          <button
            onClick={passwordGenerator}
            className="w-full mt-4 bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 py-3 rounded-xl font-bold text-white tracking-wide shadow-lg active:scale-95 transition-all duration-200"
          >
            Generate New Password
          </button>
        </div>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="absolute bottom-6 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg animate-fade-in-out">
          ✅ Password Copied!
        </div>
      )}

      {/* Toast Animation */}
      <style>{`
        @keyframes fadeInOut {
          0% { opacity: 0; transform: translateY(20px); }
          10% { opacity: 1; transform: translateY(0); }
          90% { opacity: 1; transform: translateY(0); }
          100% { opacity: 0; transform: translateY(20px); }
        }
        .animate-fade-in-out {
          animation: fadeInOut 1.5s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
}

export default App;
