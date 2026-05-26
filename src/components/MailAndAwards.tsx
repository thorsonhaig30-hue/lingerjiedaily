import React, { useState } from "react";
import { Mail, MailOpen, Award, ArrowRight, Sparkles, Send, Coins } from "lucide-react";
import { MailMessage, Badge } from "../types";
import { ALL_BADGES } from "../data";
import { playSuccessChime, playPurr } from "../utils/sound";

interface MailAndAwardsProps {
  messages: MailMessage[];
  badges: Badge[];
  attendanceBadges: number;
  magicFish: number;
  onReadMessage: (id: string) => void;
  onClaimMailBonus: (id: string, bonus: number) => void;
  onExchangeBadgeForFish: () => void;
}

export const MailAndAwards: React.FC<MailAndAwardsProps> = ({
  messages,
  badges,
  attendanceBadges,
  magicFish,
  onReadMessage,
  onClaimMailBonus,
  onExchangeBadgeForFish
}) => {
  const [activeMessage, setActiveMessage] = useState<MailMessage | null>(null);

  const handleOpenMessage = (msg: MailMessage) => {
    setActiveMessage(msg);
    onReadMessage(msg.id);
    playPurr();
  };

  const currentUnreadCount = messages.filter((m) => !m.isRead).length;

  return (
    <div id="mail-and-awards" className="space-y-6 select-none">
      {/* Banner Card */}
      <div className="bg-gradient-to-r from-[#F9F0FF] to-[#FFF0F2] rounded-3xl p-5 border border-purple-100 shadow-sm relative overflow-hidden">
        <div className="absolute right-[-10px] top-[-10px] text-purple-200/30 text-7xl select-none font-bold">信箱</div>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              ✉️ 信箱与荣誉奖状墙 Linger
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              猫咪是专属于灵儿姐的信使神兽。在这里收阅爸爸妈妈的夸奖信、系统通知，并能查看你的勋章哦！
            </p>
          </div>
          <div className="flex gap-2.5">
            {/* Attendance badge indicator */}
            <div className="bg-white/70 py-1.5 px-3 rounded-2xl border border-purple-100 text-center shadow-2xs">
              <div className="text-5xs text-slate-400 font-bold uppercase">👑 累计全勤荣誉徽章</div>
              <div className="text-sm font-black text-purple-600 font-mono mt-0.5">{attendanceBadges} 个</div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Parents / System Mail Inbox */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2 mb-4 border-b border-rose-50">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  📬 专属猫咪传信箱
                </span>
                {currentUnreadCount > 0 && (
                  <span className="text-4xs bg-pink-500 text-white font-bold px-2 py-0.5 rounded-full animate-bounce">
                    {currentUnreadCount} 封新信
                  </span>
                )}
              </div>

              {/* Messages list */}
              <div className="space-y-2.5 max-h-[350px] overflow-y-auto pr-1">
                {messages.length === 0 ? (
                  <div className="text-center py-10 space-y-2 text-slate-400">
                    <Mail size={32} className="mx-auto opacity-30" />
                    <p className="text-xs font-bold">信箱空落落的...</p>
                    <p className="text-5xs max-w-[170px] mx-auto leading-normal">
                      每天坚持完成自律列表，爸爸妈妈或小猫信使很快就会给你寄来称赞信哦！
                    </p>
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg.id}
                      onClick={() => handleOpenMessage(msg)}
                      className={`p-3 rounded-2xl border text-left cursor-pointer transition-all ${
                        msg.isRead
                          ? "bg-slate-50/50 border-slate-100 hover:bg-slate-50"
                          : "bg-purple-50/30 border-purple-100 hover:bg-purple-50/50 shadow-2xs font-semibold"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className={`text-3xs font-extrabold px-1.5 py-0.5 rounded ${
                          msg.sender === "爸妈" 
                            ? "bg-rose-100 text-rose-700" 
                            : msg.sender === "系统" 
                            ? "bg-blue-100 text-blue-700"
                            : "bg-[#FFF4E0] text-[#D87D38]"
                        }`}>
                          信使: {msg.sender}
                        </span>
                        <span className="text-5xs text-slate-400 font-mono">
                          {new Date(msg.sentAt).toLocaleDateString("zh-CN", {
                            month: "numeric",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit"
                          })}
                        </span>
                      </div>
                      <p className="text-3xs text-slate-600 line-clamp-2 leading-relaxed font-medium">
                        {msg.content}
                      </p>
                      
                      {/* Attached bonus indicator */}
                      {msg.bonusPoints && msg.bonusPoints > 0 && (
                        <div className="mt-1.5 flex items-center gap-1">
                          <span className="text-5xs bg-amber-100 text-amber-700 px-1 py-0.5 rounded font-black font-mono">
                            🎁 附件: +{msg.bonusPoints}点魔法小鱼干 / 加分!
                          </span>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Fish Bone Exchange / Swap card */}
            <div className="mt-5 pt-4 border-t border-slate-100 bg-[#FCF9FF] rounded-2xl p-3 border border-purple-100/50">
              <span className="text-4xs font-black text-purple-600 uppercase flex items-center gap-1 mb-2">
                🐟 猫咪魔法能量屋
              </span>
              <p className="text-5xs text-slate-500 leading-relaxed">
                全勤徽章太赞啦！积累的 <span className="font-bold text-purple-600">全勤荣誉徽章 👑</span> 可以用于到小猫咪这里等额兑换 <span className="font-bold text-emerald-600">“魔法小鱼干” 🐟</span> 补签卡！
              </p>
              
              <div className="mt-3 flex items-center justify-between gap-2.5">
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-xs">👑 × 1</span>
                  <ArrowRight size={12} className="text-slate-400" />
                  <span className="text-xs">🐟 × 1</span>
                </div>

                <button
                  disabled={attendanceBadges <= 0}
                  onClick={onExchangeBadgeForFish}
                  className={`py-1.5 px-3 rounded-xl text-3xs font-black transition ${
                    attendanceBadges > 0
                      ? "bg-purple-600 hover:bg-purple-700 text-white shadow-2xs text-center cursor-pointer active:scale-95"
                      : "bg-slate-100 text-slate-400 text-center cursor-not-allowed"
                  }`}
                >
                  点击兑换小鱼干
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Middle/Right Column: Honor certificates and badges */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between border-b border-rose-50 pb-2 mb-4">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                🎖️ 灵儿姐的自律徽章展览馆
              </span>
              <span className="text-4xs text-slate-400">自豪荣誉印记</span>
            </div>

            {/* Badges Layout */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {ALL_BADGES.map((badge) => {
                // Determine if this badge is unlocked based on score/badges list
                const isAwarded = badges.some((b) => b.id === badge.id);

                return (
                  <div
                    key={badge.id}
                    className={`p-3.5 rounded-2xl border transition-all duration-300 relative overflow-hidden flex flex-col justify-between ${
                      isAwarded
                        ? "bg-gradient-to-br from-amber-50/50 to-pink-50/30 border-amber-100 shadow-2xs hover:shadow-xs"
                        : "bg-slate-50/50 border-slate-100 opacity-60 grayscale"
                    }`}
                  >
                    {isAwarded && (
                      <div className="absolute top-[-8px] right-[-8px] w-6 h-6 bg-amber-400 rotate-45 flex items-center justify-center">
                        <span className="text-5xs text-white font-bold -rotate-45 block scale-75">✓</span>
                      </div>
                    )}

                    <div className="flex items-start gap-2.5">
                      <span className="text-3xl filter drop-shadow-sm shrink-0">
                        {badge.icon}
                      </span>
                      <div className="min-w-0">
                        <h4 className={`text-xs font-black truncate leading-tight ${
                          isAwarded ? "text-amber-800 font-extrabold" : "text-slate-600"
                        }`}>
                          {badge.title}
                        </h4>
                        <p className="text-5xs text-slate-400 font-extrabold uppercase mt-0.5 tracking-wider font-mono">
                          {badge.type === "academic" ? "精进成长" : badge.type === "habit" ? "完美作自尊" : "终极大奖伴侣"}
                        </p>
                      </div>
                    </div>

                    <p className="text-5xs text-slate-500 font-medium leading-relaxed mt-2 pt-2 border-t border-dashed border-slate-100 line-clamp-2">
                      {badge.description}
                    </p>

                    {isAwarded && badge.unlockedAt && (
                      <span className="text-5xs text-slate-400 font-mono mt-1 pt-1">
                        解锁于: {new Date(badge.unlockedAt).toLocaleDateString("zh-CN")}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Open Letter Modal detail */}
      {activeMessage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-[#FFFDF9] rounded-3xl p-6 max-w-sm w-full border-4 border-amber-100 shadow-xl text-left transform scale-100 transition-all relative overflow-hidden">
            {/* Letter Head decorations */}
            <div className="border-b-2 border-dashed border-amber-200 pb-3 mb-4 flex justify-between items-center text-xs font-bold text-slate-600">
              <span className="flex items-center gap-1.5">
                💌 信使小猫咪带来的信件
              </span>
              <span className="text-3xs font-mono text-slate-400">
                Linger Mailbox
              </span>
            </div>

            <div className="space-y-4 font-normal text-slate-700 text-xs leading-relaxed max-h-[250px] overflow-y-auto pr-1">
              <p className="indent-4 whitespace-pre-wrap">{activeMessage.content}</p>
            </div>

            {/* If there is attached bonus money, claim it */}
            {activeMessage.bonusPoints && activeMessage.bonusPoints > 0 && (
              <div className="mt-4 p-3 bg-amber-50 border border-amber-200 rounded-2xl flex items-center justify-between">
                <div>
                  <span className="text-5xs text-amber-700 font-black uppercase block">
                    🎁 爸妈送给你的自律鼓励金
                  </span>
                  <span className="text-xs font-black text-amber-900 font-mono mt-0.5 block">
                    +{activeMessage.bonusPoints}点 魔法小鱼干 / 积分
                  </span>
                </div>
                <button
                  onClick={() => {
                    if (activeMessage.bonusPoints) {
                      onClaimMailBonus(activeMessage.id, activeMessage.bonusPoints);
                      playSuccessChime();
                      setActiveMessage(null); // automatic close
                    }
                  }}
                  className="bg-amber-500 hover:bg-amber-600 text-white font-bold text-3xs py-1.5 px-3 rounded-xl shadow-2xs transition"
                >
                  点击领取积分入包 🎒
                </button>
              </div>
            )}

            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
              <span className="text-5xs text-slate-400 font-bold">
                信使猫咪: 已派送至小床 🐾
              </span>
              <button
                onClick={() => setActiveMessage(null)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-600 font-bold text-xs py-1 px-3 rounded-lg transition"
              >
                收好信件
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
