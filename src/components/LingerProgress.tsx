import React, { useEffect, useState } from "react";
import { Sparkles, Trophy, Award, Gift, Star, HelpCircle } from "lucide-react";
import { playSuccessChime } from "../utils/sound";

interface LingerProgressProps {
  points: number;
}

export const LingerProgress: React.FC<LingerProgressProps> = ({ points }) => {
  const [showFireworks, setShowFireworks] = useState(false);

  useEffect(() => {
    if (points >= 1000) {
      setShowFireworks(true);
      playSuccessChime();
      const timer = setTimeout(() => {
        // Stop automatically after some time or keep it as a celebrating banner
      }, 8000);
      return () => clearTimeout(timer);
    } else {
      setShowFireworks(false);
    }
  }, [points]);

  // Determine Wishing Tree status phase
  const getTreePhase = () => {
    if (points >= 1000) {
      return {
        name: "✨ 终极奇迹金粉星愿树 ✨",
        desc: "天哪！星愿树已完全绽放奇迹，星光洒落！可以向爸爸妈妈兑换终极神圣大礼啦！",
        phase: 5
      };
    }
    if (points >= 700) {
      return {
        name: "🌸 璀璨玲珑开花树",
        desc: "星愿树繁花似锦，粉红色花苞挂满枝头！距离1000分终极神圣大奖仅一步之遥！",
        phase: 4
      };
    }
    if (points >= 400) {
      return {
        name: "🌳 郁郁葱葱枝繁叶茂树",
        desc: "大树变得沉稳壮实，叶子闪烁着绿光。灵儿姐已经坚持自律很久啦，大赞！",
        phase: 3
      };
    }
    if (points >= 150) {
      return {
        name: "🌱 迎朝阳生机勃勃小树苗",
        desc: "刚钻出头的小绿苗开始长出强壮枝桠，大树正在渴望养分，继续修炼哦！",
        phase: 2
      };
    }
    return {
      name: "🌾 含苞欲放自律能量种子",
      desc: "刚刚破土的新芽正在沉淀能量，积累150分它就能迈入幼苗生长阶段哦！",
      phase: 1
    };
  };

  const currentPhase = getTreePhase();
  const percentage = Math.min((points / 1000) * 100, 100);

  // SVG representation details for Tree Growth
  const renderTreeSVG = () => {
    const p = currentPhase.phase;
    return (
      <svg viewBox="0 0 200 200" width="100%" height="100%" className="drop-shadow-md">
        {/* Background grass mound */}
        <ellipse cx="100" cy="170" rx="60" ry="15" fill="#E2F0CB" />
        <ellipse cx="100" cy="173" rx="45" ry="8" fill="#B5EAD7" opacity="0.6" />

        {/* Level 1: Tiny Sprout */}
        {p === 1 && (
          <g className="animate-pulse">
            {/* Seed shell */}
            <path d="M 90 168 Q 95 158 92 168" stroke="#8A6E53" strokeWidth="4" strokeLinecap="round" fill="none" />
            {/* Little stem */}
            <path d="M 100 170 Q 102 150 96 142" stroke="#52B788" strokeWidth="4.5" strokeLinecap="round" fill="none" />
            {/* Small leaves */}
            <path d="M 96 142 C 86 138, 86 148, 96 142 Z" fill="#74C69D" stroke="#40916C" strokeWidth="1" />
            <path d="M 96 142 C 106 136, 110 144, 96 142 Z" fill="#95D5B2" stroke="#40916C" strokeWidth="1" />
          </g>
        )}

        {/* Level 2: Small Sapling */}
        {p === 2 && (
          <g className="animate-bounce duration-1000">
            {/* Trunk */}
            <path d="M 96 170 Q 100 135 102 120" stroke="#8E7051" strokeWidth="6" strokeLinecap="round" fill="none" />
            {/* Side branch */}
            <path d="M 99 150 Q 85 140 80 142" stroke="#8E7051" strokeWidth="4" strokeLinecap="round" fill="none" />
            <path d="M 101 135 Q 115 125 120 128" stroke="#8E7051" strokeWidth="4" strokeLinecap="round" fill="none" />
            
            {/* Leaves balls */}
            <circle cx="80" cy="142" r="12" fill="#74C69D" opacity="0.9" />
            <circle cx="102" cy="116" r="15" fill="#52B788" opacity="0.9" />
            <circle cx="120" cy="128" r="11" fill="#95D5B2" opacity="0.9" />
          </g>
        )}

        {/* Level 3: Strong Medium Tree */}
        {p === 3 && (
          <g>
            {/* Trunk */}
            <path d="M 92 170 Q 100 125 102 100" stroke="#856140" strokeWidth="11" strokeLinecap="round" fill="none" />
            {/* Branches */}
            <path d="M 96 140 Q 75 125 65 125" stroke="#856140" strokeWidth="7" fill="none" />
            <path d="M 100 125 Q 125 110 135 115" stroke="#856140" strokeWidth="7" fill="none" />
            
            {/* Rich green leave groupings */}
            <circle cx="65" cy="122" r="22" fill="#52B788" opacity="0.9" />
            <circle cx="102" cy="94" r="26" fill="#40916C" opacity="0.95" />
            <circle cx="132" cy="112" r="20" fill="#74C69D" opacity="0.9" />
            <circle cx="83" cy="104" r="18" fill="#95D5B2" opacity="0.85" />
          </g>
        )}

        {/* Level 4: Blossoming Wishing Tree */}
        {p === 4 && (
          <g>
            {/* Trunk */}
            <path d="M 92 170 Q 100 120 102 90" stroke="#755232" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M 96 135 Q 70 120 52 118" stroke="#755232" strokeWidth="9" strokeLinecap="round" fill="none" />
            <path d="M 100 115 Q 130 98 148 100" stroke="#755232" strokeWidth="9" strokeLinecap="round" fill="none" />

            {/* Lush leave bounds */}
            <circle cx="52" cy="115" r="26" fill="#38A3A5" opacity="0.85" />
            <circle cx="102" cy="80" r="34" fill="#2D6A4F" opacity="0.95" />
            <circle cx="145" cy="96" r="26" fill="#52B788" opacity="0.9" />
            <circle cx="78" cy="94" r="24" fill="#74C69D" opacity="0.8" />
            <circle cx="122" cy="84" r="25" fill="#4D908E" opacity="0.8" />

            {/* Pink blossoms / flowers */}
            <g className="animate-pulse">
              <circle cx="50" cy="105" r="5" fill="#FFC6FF" />
              <circle cx="100" cy="65" r="6" fill="#FFADAD" />
              <circle cx="142" cy="92" r="5.5" fill="#FFD6A5" />
              <circle cx="80" cy="88" r="5" fill="#FFC6FF" />
              <circle cx="118" cy="74" r="6" fill="#FFADAD" />
              <circle cx="105" cy="98" r="6" fill="#FDFFB6" />
              <circle cx="72" cy="118" r="5" fill="#FFADAD" />
            </g>
          </g>
        )}

        {/* Level 5: Golden Magic Fairy Tree */}
        {p === 5 && (
          <g>
            {/* Sparkle background elements */}
            <circle cx="100" cy="90" r="75" fill="url(#goldenGlow)" opacity="0.2" className="animate-pulse" />

            {/* Trunk */}
            <path d="M 92 170 Q 100 115 102 85" stroke="#664627" strokeWidth="15" strokeLinecap="round" fill="none" />
            <path d="M 96 130 Q 64 110 44 105" stroke="#664627" strokeWidth="10" strokeLinecap="round" fill="none" />
            <path d="M 100 110 Q 135 90 156 92" stroke="#664627" strokeWidth="10" strokeLinecap="round" fill="none" />

            {/* Golden & Rainbow lush leaf clumps */}
            <circle cx="44" cy="100" r="28" fill="#FFD166" opacity="0.9" />
            <circle cx="102" cy="74" r="36" fill="#F4A261" opacity="0.95" />
            <circle cx="152" cy="88" r="30" fill="#E76F51" opacity="0.9" />
            <circle cx="74" cy="88" r="26" fill="#2A9D8F" opacity="0.85" />
            <circle cx="128" cy="76" r="28" fill="#264653" opacity="0.85" />

            {/* Shining stars & diamond achievements fruits */}
            <g className="animate-bounce">
              <path d="M 44 95 L 46 88 L 52 88 L 47 84 L 49 77 L 44 82 L 39 77 L 41 84 L 36 88 L 42 88 Z" fill="#FFF" />
              <path d="M 102 62 L 104 53 L 111 53 L 105 48 L 107 40 L 102 46 L 97 40 L 99 48 L 93 53 L 100 53 Z" fill="#FFF3A1" />
              <path d="M 148 83 L 150 75 L 157 75 L 151 70 L 153 62 L 148 68 L 143 62 L 145 70 L 139 75 L 146 75 Z" fill="#FFF" />
            </g>
            
            {/* Pixie Dust */}
            <g className="animate-pulse" opacity="0.8">
              <circle cx="35" cy="120" r="2" fill="#FFF" />
              <circle cx="85" cy="50" r="1.5" fill="#FFF" opacity="0.9"/>
              <circle cx="122" cy="55" r="2" fill="#FFF" />
              <circle cx="165" cy="115" r="1" fill="#FFF" />
              <circle cx="105" cy="105" r="2.5" fill="#FFF" />
            </g>
          </g>
        )}

        {/* Gradients declaration */}
        <defs>
          <radialGradient id="goldenGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE28C" />
            <stop offset="100%" stopColor="#FFAAA6" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
    );
  };

  return (
    <div id="linger-progress" className="space-y-6 select-none relative">
      
      {/* Full-screen celebratory firework overlay if score reaches 1000 */}
      {showFireworks && (
        <div className="absolute inset-0 z-40 bg-pink-100/20 rounded-3xl overflow-hidden pointer-events-none flex flex-col items-center justify-center text-center">
          {/* Animated colorful visual sprinkles simulating firework blasts */}
          <div className="absolute top-10 left-1/4 w-32 h-32 bg-radial-gradient from-pink-400 to-transparent rounded-full animate-ping opacity-75" />
          <div className="absolute top-32 right-1/4 w-40 h-40 bg-radial-gradient from-yellow-300 to-transparent rounded-full animate-ping duration-1500 opacity-60" />
          <div className="absolute bottom-20 left-1/3 w-36 h-36 bg-radial-gradient from-cyan-400 to-transparent rounded-full animate-ping duration-1000 opacity-70" />
          
          <div className="bg-white/95 backdrop-blur-xs p-6 rounded-3xl max-w-sm border-2 border-amber-300 shadow-2xl relative z-10 pointer-events-auto transform animate-bounce">
            <span className="text-5xl">🎆 🏆 🎆</span>
            <h2 className="text-lg font-black text-amber-600 mt-3">恭喜灵儿姐登顶1000点成就！</h2>
            <p className="text-3xs text-slate-500 mt-1 leading-relaxed">
              你太了不起了！坚持不懈的修炼让星愿树幻化奇迹，专属猫咪已经幻化成<span>“猫咪小精灵”</span>守护在小窝上空！
            </p>
            <div className="mt-4 p-2.5 bg-amber-50 rounded-xl border border-amber-200">
              <span className="text-4xs text-amber-700 font-extrabold uppercase">🎁 现实终极兑奖清单</span>
              <p className="text-2xs font-bold text-amber-900 mt-1">⭐ 自选游乐园畅玩一次 ⭐</p>
              <p className="text-3xs text-slate-500">心仪爆款大盲盒、或极其漂亮的舞蹈裙服！</p>
            </div>
            <button 
              onClick={() => setShowFireworks(false)} 
              className="mt-4 bg-slate-800 hover:bg-slate-900 text-white font-bold text-3xs py-1.5 px-4 rounded-xl transition"
            >
              关闭特效・继续收集 🐾
            </button>
          </div>
        </div>
      )}

      {/* Main Bar Info */}
      <div className="bg-gradient-to-r from-[#FCFFE6] to-[#E6F4FF] rounded-3xl p-5 border border-lime-100 shadow-sm relative overflow-hidden">
        <div className="absolute right-[-10px] top-[-10px] text-lime-200/30 text-7xl select-none font-bold">进度</div>
        <div className="relative z-10">
          <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5精密">
            🌳 灵儿姐的1000分星愿树
          </h2>
          <p className="text-xs text-slate-500 mt-1.5">
            大礼包离你不再遥远！每天自律打卡，看着这株星愿树逐渐扎根、萌芽、繁茂，直至彻底绽放烟花盛典。
          </p>
        </div>
      </div>

      {/* Grid: Left column Tree Canvas, Right column Goals & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Animated Tree Canvas inside white border container */}
        <div className="md:col-span-1 bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between items-center text-center">
          <div className="w-full">
            <span className="text-5xs bg-lime-50 text-lime-700 border border-lime-100 px-2 py-0.5 rounded-full font-black uppercase">
              星愿树成长阶段
            </span>
            <h4 className="text-xs font-black text-rose-500 mt-2">
              {currentPhase.name}
            </h4>
          </div>

          <div className="w-full max-w-[180px] my-4 aspect-square">
            {renderTreeSVG()}
          </div>

          <p className="text-5xs text-slate-400 font-medium leading-relaxed max-w-[180px] mx-auto">
            {currentPhase.desc}
          </p>
        </div>

        {/* Milestone Steps Timeline Slider */}
        <div className="md:col-span-2 bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-rose-50 pb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                📈 自律积分总干线 / 里程碑
              </span>
              <span className="text-3xs font-black font-mono text-indigo-500 bg-indigo-50 px-2 py-0.5 rounded-full">
                进度: {percentage.toFixed(0)}%
              </span>
            </div>

            {/* High visual metric bar */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between items-center text-4xs text-slate-400 font-bold uppercase">
                <span>0 分</span>
                <span className="text-rose-500 font-extrabold text-xs">当前: {points} 分</span>
                <span>1000 终极目标</span>
              </div>
              
              {/* Outer Slider Line */}
              <div className="h-5 bg-slate-100 rounded-full border border-slate-200/50 relative overflow-hidden p-0.5">
                {/* Growth Glow Bar */}
                <div 
                  style={{ width: `${percentage}%` }}
                  className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-indigo-400 transition-all duration-1000 relative shadow-xs"
                >
                  {/* Floating sparkles on tail edge */}
                  <div className="absolute right-1 top-0 bottom-0 flex items-center justify-center">
                    <span className="h-2.5 w-2.5 rounded-full bg-white opacity-80 animate-pulse" />
                  </div>
                </div>
              </div>
            </div>

            {/* Milestone rewards nodes */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-3">
              {[
                { s: 100, reward: "1阶小玩具 + 免家务盲盒卡 🎁", done: points >= 100 },
                { s: 300, reward: "3个手办 + 多看半小时动画 📺", done: points >= 300 },
                { s: 500, reward: "5个手办 + 购买漂亮贴纸卡 🎨", done: points >= 500 },
                { s: 1000, reward: "猫咪小精灵 + 游乐园大礼 👑", done: points >= 1000 }
              ].map((m) => (
                <div 
                  key={m.s}
                  className={`p-2.5 rounded-2xl border text-left flex flex-col justify-between transition-all ${
                    m.done 
                      ? "bg-slate-50 border-emerald-100" 
                      : "bg-slate-50/20 border-slate-100 opacity-60"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-3xs font-black text-slate-800">{m.s} 分</span>
                    {m.done && <span className="text-3xs text-emerald-500">✓ 已达</span>}
                  </div>
                  <p className="text-5xs text-slate-500 font-semibold leading-relaxed mt-1.5">
                    {m.reward}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Parents ultimate pledge note */}
          <div className="mt-5 p-3.5 bg-amber-50/50 border border-amber-100/50 rounded-2xl flex items-start gap-2.5">
            <Trophy size={16} className="text-amber-500 shrink-0 mt-0.5" />
            <div>
              <span className="text-4xs font-bold text-amber-800 block">🏆 灵儿姐的终极大礼包许诺书：</span>
              <p className="text-5xs text-amber-700/80 leading-normal mt-1">
                当灵儿姐积攒满累计 <span className="font-bold">1000分</span> 时，可凭此奖状要求爸爸妈妈解锁 “迪士尼乐园/欢乐谷狂欢、一套超级梦幻好看的舞蹈服饰、或是梦寐以求的大抱熊手办！” 爸爸妈妈绝对信守承诺，为你骄傲，喵呜！
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
