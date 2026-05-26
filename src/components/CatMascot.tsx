import React, { useState } from "react";
import { Sparkles, Heart } from "lucide-react";

interface CatMascotProps {
  points: number;
  sleeping?: boolean;
  onInteracted?: () => void;
}

export const CatMascot: React.FC<CatMascotProps> = ({ points, sleeping = false, onInteracted }) => {
  const [animationState, setAnimationState] = useState<"idle" | "patted" | "happy" | "purring">("idle");
  const [hovered, setHovered] = useState(false);

  const isElf = points >= 1000;

  const handlePat = () => {
    if (sleeping) return;
    setAnimationState("patted");
    if (onInteracted) onInteracted();
    
    // Auto reset to idle
    setTimeout(() => {
      setAnimationState("purring");
      setTimeout(() => setAnimationState("idle"), 2500);
    }, 1200);
  };

  // Get current status of the cat
  const getCatStatusText = () => {
    if (isElf) return "猫咪小精灵 (已幻化形态 ✨)";
    if (sleeping) return "趴在大树下午睡中... 💤 (灵儿姐按时躺下，我也能安心睡觉)";
    if (animationState === "patted") return "喵呜~ 好舒服呀！(灵儿姐摸了摸我) 💕";
    if (animationState === "purring") return "咕噜咕噜~ 觉得干劲满满！🐾";
    return "趴着晒太阳中... 🐾 给灵儿姐加油哦！";
  };

  return (
    <div 
      className="flex flex-col items-center justify-center p-3 relative select-none"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div 
        onClick={handlePat}
        className={`w-48 h-44 cursor-pointer relative transition-transform duration-500 hover:scale-105 ${
          sleeping ? "opacity-90" : ""
        }`}
      >
        {/* Sparkles if it's an Elf */}
        {isElf && (
          <div className="absolute inset-0 pointer-events-none animate-pulse">
            <span className="absolute top-2 left-6 text-pink-400 text-lg animate-bounce duration-1000">✨</span>
            <span className="absolute top-8 right-4 text-purple-400 text-xl animate-bounce duration-700">✨</span>
            <span className="absolute bottom-8 left-2 text-yellow-400 text-sm animate-bounce duration-500">⭐</span>
            <span className="absolute top-20 right-8 text-cyan-400 text-lg">🧚‍♀️</span>
          </div>
        )}

        {/* The SVG Cat */}
        <svg 
          viewBox="0 0 200 200" 
          width="100%" 
          height="100%" 
          className="drop-shadow-md"
        >
          {/* Pixie Wings (if points >= 1000) */}
          {isElf && (
            <g className="animate-wiggle">
              {/* Left back wing */}
              <path 
                d="M 60 70 C 10 50, 10 110, 65 95 C 40 120, 60 140, 75 110" 
                fill="#C7CEEA" 
                className="animate-pulse" 
                opacity="0.8" 
                stroke="#A2B1DF" 
                strokeWidth="1.5"
              />
              {/* Right back wing */}
              <path 
                d="M 140 70 C 190 50, 190 110, 135 95 C 160 120, 140 140, 125 110" 
                fill="#FF9AA2" 
                className="animate-pulse" 
                opacity="0.8" 
                stroke="#FFAAA6" 
                strokeWidth="1.5"
              />
            </g>
          )}

          {/* Cat body */}
          {/* Sleeping pose */}
          {sleeping ? (
            <g>
              {/* Shadow */}
              <ellipse cx="100" cy="145" rx="55" ry="12" fill="#E8DED1" opacity="0.6"/>
              
              {/* Sleeping compact body */}
              <path 
                d="M 50 140 C 45 95, 155 95, 150 140 Z" 
                fill="#FFF4E0" 
                stroke="#E2D2B8" 
                strokeWidth="3"
              />
              {/* Head resting */}
              <path 
                d="M 110 135 C 90 135, 80 100, 100 85 C 120 70, 140 100, 130 135 Z" 
                fill="#FFEBD3" 
                stroke="#E2D2B8" 
                strokeWidth="3.5"
              />
              {/* Ear L */}
              <path d="M 85 95 L 75 75 L 100 90 Z" fill="#FFAAA6" stroke="#E2D2B8" strokeWidth="2.5"/>
              {/* Ear R */}
              <path d="M 125 95 L 135 75 L 115 90 Z" fill="#FFAAA6" stroke="#E2D2B8" strokeWidth="2.5"/>
              
              {/* Sleeping Eyes (Closed curved lines) */}
              <path d="M 90 115 Q 95 120 100 115" fill="none" stroke="#685542" strokeWidth="3" strokeLinecap="round"/>
              <path d="M 115 115 Q 120 120 125 115" fill="none" stroke="#685542" strokeWidth="3" strokeLinecap="round"/>
              
              {/* Sleeping mouth */}
              <path d="M 105 123 Q 107 125 110 123" fill="none" stroke="#685542" strokeWidth="2" strokeLinecap="round"/>
              {/* Blush */}
              <circle cx="85" cy="120" r="4" fill="#FFB7B2" opacity="0.7"/>
              <circle cx="127" cy="120" r="4" fill="#FFB7B2" opacity="0.7"/>

              {/* Tail wrapped around */}
              <path 
                d="M 145 138 C 155 138, 165 120, 155 105 C 145 115, 140 130, 145 138" 
                fill="#FFF4E0" 
                stroke="#E2D2B8" 
                strokeWidth="3.5"
              />
            </g>
          ) : (
            /* Active pose (Breathing / Playing) */
            <g>
              {/* Shadow */}
              <ellipse 
                cx="100" 
                cy="162" 
                rx={animationState === "patted" ? "65" : "55"} 
                ry="10" 
                fill="#E8DED1" 
                opacity="0.8"
              />

              {/* Back Tail (twitches or sways) */}
              <path 
                d="M 140 130 C 175 120, 185 60, 160 50 C 145 60, 150 100, 132 125" 
                fill="#FFF4E0" 
                stroke="#E2D2B8" 
                strokeWidth="3.5"
                className={`origin-bottom ${animationState === "patted" ? "animate-bounce" : "animate-pulse"}`}
              />

              {/* Main Body */}
              <path 
                d="M 60 155 C 50 110, 150 110, 140 155 Z" 
                fill="#FFF4E0" 
                stroke="#E2D2B8" 
                strokeWidth="4" 
                className={animationState === "happy" ? "scale-y-105 origin-bottom" : ""}
              />

              {/* White patch on tummy */}
              <ellipse cx="100" cy="148" rx="28" ry="18" fill="#FFFFFF" />

              {/* Head */}
              <ellipse 
                cx="100" 
                cy="102" 
                rx="48" 
                ry="40" 
                fill="#FFEBD3" 
                stroke="#E2D2B8" 
                strokeWidth="4.5"
                className={animationState === "patted" ? "translate-y-1.5" : "animate-bounce duration-2000"}
              />

              {/* Left Pink Inner Ear */}
              <path 
                d="M 60 85 L 45 50 L 80 75 Z" 
                fill="#FFAAA6" 
                stroke="#E2D2B8" 
                strokeWidth="3.5"
                className={animationState === "patted" ? "rotate-[-5deg] origin-bottom-right" : ""}
              />
              {/* Right Pink Inner Ear */}
              <path 
                d="M 140 85 L 155 50 L 120 75 Z" 
                fill="#FFAAA6" 
                stroke="#E2D2B8" 
                strokeWidth="3.5"
                className={animationState === "patted" ? "rotate-[5deg] origin-bottom-left" : ""}
              />

              {/* Cute Cat Eyes */}
              {animationState === "patted" ? (
                // Happy curved eyes "^ ^"
                <g stroke="#685542" strokeWidth="4.5" strokeLinecap="round" fill="none">
                  <path d="M 78 103 Q 85 96 92 103" />
                  <path d="M 108 103 Q 115 96 122 103" />
                </g>
              ) : animationState === "purring" ? (
                // Winking eyes
                <g>
                  <circle cx="85" cy="103" r="5.5" fill="#685542" />
                  <path d="M 108 103 Q 115 96 122 103" stroke="#685542" strokeWidth="4.5" strokeLinecap="round" fill="none" />
                </g>
              ) : (
                // Standard giant cartoon eyes
                <g>
                  {/* Left Outer Eye */}
                  <circle cx="84" cy="102" r="7.5" fill="#685542" />
                  <circle cx="82" cy="100" r="2.5" fill="#FFFFFF" />
                  {/* Right Outer Eye */}
                  <circle cx="116" cy="102" r="7.5" fill="#685542" />
                  <circle cx="114" cy="100" r="2.5" fill="#FFFFFF" />
                </g>
              )}

              {/* Tiny Pink Nose and Kitty Mouth */}
              <polygon points="98,110 102,110 100,113" fill="#FFAAA6" />
              <path 
                d="M 94 116 Q 100 121 100 116 Q 100 121 106 116" 
                fill="none" 
                stroke="#685542" 
                strokeWidth="3" 
                strokeLinecap="round"
              />

              {/* Whiskers */}
              <line x1="45" y1="108" x2="25" y2="105" stroke="#E2D2B8" strokeWidth="3" strokeLinecap="round"/>
              <line x1="45" y1="116" x2="23" y2="117" stroke="#E2D2B8" strokeWidth="3" strokeLinecap="round"/>
              
              <line x1="155" y1="108" x2="175" y2="105" stroke="#E2D2B8" strokeWidth="3" strokeLinecap="round"/>
              <line x1="155" y1="116" x2="177" y2="117" stroke="#E2D2B8" strokeWidth="3" strokeLinecap="round"/>

              {/* Blushing checks */}
              <circle cx="70" cy="112" r="5" fill="#FFB7B2" opacity="0.6"/>
              <circle cx="130" cy="112" r="5" fill="#FFB7B2" opacity="0.6"/>

              {/* Left & Right Paws waving / placed */}
              <ellipse 
                cx="75" 
                cy="154" 
                rx="9" 
                ry="7" 
                fill="#FFFFFF" 
                stroke="#E2D2B8" 
                strokeWidth="2"
                className={animationState === "patted" ? "translate-y-[-8px] animate-bounce" : ""}
              />
              <ellipse 
                cx="125" 
                cy="154" 
                rx="9" 
                ry="7" 
                fill="#FFFFFF" 
                stroke="#E2D2B8" 
                strokeWidth="2"
                className={animationState === "patted" ? "translate-y-[-8px] animate-bounce" : ""}
              />
            </g>
          )}

          {/* Golden Pixie Tiara if Elf */}
          {isElf && (
            <path 
              d="M 85 64 L 90 53 L 100 62 L 110 53 L 115 64 Z" 
              fill="#FFE28C" 
              stroke="#F5B245" 
              strokeWidth="2"
              className="animate-pulse"
            />
          )}
        </svg>

        {/* Floating Heart over head on patting */}
        {animationState === "patted" && (
          <div className="absolute top-0 left-12 p-1 text-rose-500 animate-ping">
            <Heart size={28} fill="currentColor" />
          </div>
        )}
      </div>

      {/* Bubble text with nice typography */}
      <div className="mt-1 bg-white border border-rose-100 rounded-2xl py-1.5 px-4 max-w-[280px] shadow-sm flex items-center justify-center space-x-1 duration-300">
        <span className="text-xs font-medium text-slate-600 line-clamp-2 text-center leading-normal select-none">
          {getCatStatusText()}
        </span>
        {!sleeping && (
          <button 
            onClick={handlePat}
            title="抚摸猫咪"
            className="text-indigo-400 hover:text-indigo-600 font-bold text-xs p-1 rounded-full hover:bg-slate-50 transition"
          >
            👋
          </button>
        )}
      </div>
    </div>
  );
};
