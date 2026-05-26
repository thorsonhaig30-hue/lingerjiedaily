import React, { useState } from "react";
import { Gift, Archive, Heart, Trash2, ShieldAlert, Sparkles, AlertCircle } from "lucide-react";
import { CollectibleToy, MailMessage } from "../types";
import { ALL_COLLECTIBLES, BLIND_BOX_REWARDS } from "../data";
import { playMeow, playSuccessChime, playPurr } from "../utils/sound";

interface CatHomeProps {
  points: number;
  magicFish: number;
  unlockedToyIds: string[];
  onUnlockToy: (toyId: string, privilegeName: string) => void;
  onAddMessage: (msg: MailMessage) => void;
}

export const CatHome: React.FC<CatHomeProps> = ({
  points,
  magicFish,
  unlockedToyIds,
  onUnlockToy,
  onAddMessage
}) => {
  const [claiming, setClaiming] = useState(false);
  const [openedBoxResult, setOpenedBoxResult] = useState<{
    toy: CollectibleToy;
    privilege: string;
  } | null>(null);

  // Maximum boxes that can be unlocked based on score
  const maxBoxesPossible = Math.floor(points / 100);
  const claimedCount = unlockedToyIds.length;
  const pendingBoxes = maxBoxesPossible - claimedCount;

  // Find remaining locked toys
  const lockedToys = ALL_COLLECTIBLES.filter(t => !unlockedToyIds.includes(t.id));

  const handleOpenBlindBox = () => {
    if (pendingBoxes <= 0 || lockedToys.length === 0 || claiming) return;

    setClaiming(true);
    playPurr();

    // Trigger cat meow and delay for paw push animation
    setTimeout(() => {
      // Pick a random locked toy
      const randomToyIdx = Math.floor(Math.random() * lockedToys.length);
      const chosenToy = lockedToys[randomToyIdx];

      // Pick a random privilege reward card
      const randomPrivilegeIdx = Math.floor(Math.random() * BLIND_BOX_REWARDS.length);
      const chosenPrivilege = BLIND_BOX_REWARDS[randomPrivilegeIdx].name;

      playSuccessChime();

      setOpenedBoxResult({
        toy: chosenToy,
        privilege: chosenPrivilege
      });

      // Commit to parent state
      onUnlockToy(chosenToy.id, chosenPrivilege);

      // System records this with an automated letter in the MailBox!
      const letter: MailMessage = {
        id: `blind_box_praise_${Date.now()}`,
        sender: "系统",
        content: `恭喜灵儿姐攒满新的100分！在【猫咪小窝】兑换了一只“小鱼干盲盒”。开出了精致饰品【${chosenToy.name}】（已陈列在橱窗中），并获得了现实兑换券：【${chosenPrivilege}】！请凭此通知找爸爸妈妈兑现哦！✨`,
        sentAt: new Date().toISOString(),
        isRead: false
      };
      onAddMessage(letter);

      setClaiming(false);
    }, 1800);
  };

  const handleCloseOverlay = () => {
    setOpenedBoxResult(null);
  };

  return (
    <div id="cat-home" className="space-y-6 select-none">
      {/* Head banner */}
      <div className="bg-gradient-to-r from-[#FFF0F2] to-[#FFF6E6] rounded-3xl p-5 border border-rose-100 shadow-sm relative overflow-hidden">
        <div className="absolute right-[-10px] top-[-10px] text-pink-200/30 text-7xl select-none font-bold">小窝</div>
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              🐱 灵儿姐的猫咪温暖小窝
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              这里是收藏猫咪极品手办的梦幻陈列柜。灵儿姐每积累 
              <span className="font-bold text-rose-500 font-mono text-xs"> 100 </span>分，
              猫主人就会为你推出来一个神奇盲盒鱼干！
            </p>
          </div>
          <div className="bg-white/70 py-2 px-4 rounded-2xl border border-rose-100 text-center shrink-0 shadow-2xs">
            <div className="text-3xs text-slate-400 font-bold">已累积总积分</div>
            <div className="text-lg font-black text-rose-500 font-mono">{points} <span className="text-xs">分</span></div>
            <div className="text-4xs text-slate-400 font-semibold mt-0.5">每满100分可解锁一盒</div>
          </div>
        </div>
      </div>

      {/* Grid containing Play Wall and Claims */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left/Middle Column: Cabinet of Collectibles */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs">
            <div className="flex items-center justify-between mb-4 border-b border-rose-50 pb-2">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                🧸 灵儿姐珍藏橱窗手办墙 ({claimedCount} / {ALL_COLLECTIBLES.length})
              </span>
              <span className="text-4xs bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-full font-bold uppercase">
                手办成就感
              </span>
            </div>

            {/* Showcase Cabinet Styling */}
            <div className="bg-[#FAF6F0] rounded-2xl p-4 md:p-6 border-4 border-[#E8DED1] shadow-inner relative">
              {/* Inner shelf wooden grid layout */}
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5 relative z-10">
                {ALL_COLLECTIBLES.map((toy) => {
                  const isUnlocked = unlockedToyIds.includes(toy.id);

                  return (
                    <div 
                      key={toy.id}
                      className="group flex flex-col items-center justify-between p-3.5 rounded-2xl bg-white border border-dashed border-[#DFD3C3] hover:border-pink-300 transition-all duration-300 shadow-2xs aspect-square relative"
                    >
                      {/* Ribbon banner if unlocked */}
                      {isUnlocked && (
                        <span className="absolute top-1 left-1 flex h-1.5 w-1.5">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-pink-500"></span>
                        </span>
                      )}

                      {/* Toy Icon bubble */}
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl transition duration-500 shadow-2xs ${
                        isUnlocked 
                          ? `bg-gradient-to-br ${toy.color} scale-100 group-hover:scale-110` 
                          : "bg-slate-100 grayscale scale-95 opacity-50"
                      }`}>
                        {isUnlocked ? toy.icon : "🔒"}
                      </div>

                      {/* Toy description */}
                      <div className="text-center mt-2 w-full">
                        <div className={`text-4xs font-bold truncate ${
                          isUnlocked ? "text-slate-700" : "text-slate-400"
                        }`}>
                          {toy.name}
                        </div>
                        <div className="text-5xs text-slate-400 font-medium scale-90 origin-center truncate">
                          {isUnlocked ? "已陈列 ✨" : "待赢取罐"}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Wooden floors look */}
              <div className="absolute left-0 right-0 h-1.5 bg-[#DFD3C3]/50 bottom-[33%]" />
              <div className="absolute left-0 right-0 h-1.5 bg-[#DFD3C3]/50 bottom-[66%]" />
            </div>

            <p className="text-5xs text-slate-400 text-center mt-3">
              * 兑换现实特权后，小窝里的盲盒手办就会永久点亮哦！收集满橱窗向朋友展示吧！
            </p>
          </div>
        </div>

        {/* Right Column: Blind Box Redeem Center */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs h-full flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-2 mb-4 border-b border-rose-50">
                <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  🎁 神奇盲盒兑现入口
                </span>
                <span className="text-3xs font-bold font-mono text-rose-500 bg-rose-50 px-2 py-0.5 rounded-full">
                  可兑换: {pendingBoxes} 盒
                </span>
              </div>

              {/* Blind Box visual */}
              <div className="flex flex-col items-center justify-center p-4 bg-rose-50/20 rounded-2xl border border-rose-100/40 min-h-[190px]">
                {pendingBoxes > 0 ? (
                  <div className="text-center space-y-4 w-full">
                    <p className="text-2xs text-rose-600 font-bold animate-bounce">
                      ✨ 小猫咪叼来了新的惊喜！
                    </p>
                    
                    {/* Shaking Blind Box Container */}
                    <div 
                      onClick={handleOpenBlindBox}
                      className={`cursor-pointer mx-auto w-24 h-24 bg-gradient-to-tr from-amber-200 via-rose-200 to-pink-300 rounded-3xl shadow-md flex items-center justify-center relative border border-white p-0.5 ${
                        claiming ? "animate-ping max-scale-90" : "animate-shake hover:scale-105"
                      }`}
                    >
                      {/* Box detail drawing */}
                      <div className="absolute inset-1.5 bg-white/40 backdrop-blur-3xs rounded-2xl border border-dashed border-white/60 flex flex-col items-center justify-center">
                        <span className="text-4xl">🎁</span>
                        <span className="text-4xs font-black text-rose-600 mt-1 uppercase tracking-widest font-mono">
                          Linger
                        </span>
                      </div>
                    </div>

                    <button
                      onClick={handleOpenBlindBox}
                      disabled={claiming}
                      className="w-full text-xs font-bold text-white bg-gradient-to-r from-pink-400 to-rose-400 hover:from-pink-500 hover:to-rose-500 py-2.5 px-4 rounded-xl shadow-xs transition duration-300 transform active:scale-95"
                    >
                      {claiming ? "🐱 猫爪推送中..." : "点击召唤小鱼干盲盒"}
                    </button>
                  </div>
                ) : (
                  <div className="text-center p-4 space-y-3">
                    <div className="text-4xl opacity-50 grayscale">📦</div>
                    <p className="text-xs font-bold text-slate-500">暂时没有待开盲盒哦</p>
                    <p className="text-4xs text-slate-400 leading-normal max-w-[200px] mx-auto">
                      灵儿姐距离下一个盲盒还差{" "}
                      <span className="text-rose-500 font-bold font-mono">
                        {100 - (points % 100)}
                      </span>{" "}
                      分！快去【今日修炼】打卡做任务，和小猫咪赚积分吧！
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Display list of random possible cards */}
            <div className="mt-4 pt-4 border-t border-slate-100">
              <span className="text-5xs font-bold text-slate-400 flex items-center gap-1.5 mb-2 uppercase">
                🧩 盲盒可能掉落的现实特权
              </span>
              <div className="grid grid-cols-1 gap-1.5">
                {BLIND_BOX_REWARDS.map((reward) => (
                  <div 
                    key={reward.id} 
                    className="flex justify-between items-center bg-slate-50 border border-slate-100 p-1.5 rounded-lg text-4xs text-slate-600 font-medium"
                  >
                    <span>{reward.name}</span>
                    <span className="text-3xs font-semibold text-slate-400 font-mono text-center">
                      (胜率: {reward.chance})
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Blind Box Opening Animation/Result Overlay modal */}
      {openedBoxResult && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-xs p-4 animate-fade-in">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full border border-pink-100 shadow-xl text-center transform scale-100 transition-all relative overflow-hidden">
            {/* Sparkle backgrounds */}
            <div className="absolute top-2 left-4 text-3xl animate-bounce">✨</div>
            <div className="absolute top-24 right-4 text-2xl animate-bounce">✨</div>

            <div className="w-16 h-16 rounded-full bg-pink-100 text-pink-500 flex items-center justify-center mx-auto text-3xl mb-4 animate-bounce">
              🎉
            </div>

            <h3 className="text-base font-black text-rose-500">
              喵呜~ 盲盒开出来啦！
            </h3>
            
            <p className="text-5xs text-slate-400 uppercase tracking-wide font-black mt-1">
              Cat Blind Box Discovered
            </p>

            {/* Earned Toy depiction */}
            <div className="my-5 p-4 bg-slate-50/70 rounded-2xl border border-slate-100 flex flex-col items-center">
              <span className="text-5xl">{openedBoxResult.toy.icon}</span>
              <span className="text-xs font-black text-slate-800 mt-2">
                【已解锁饰品】{openedBoxResult.toy.name}
              </span>
              <p className="text-5xs text-slate-400 max-w-[200px] mt-1 text-center">
                {openedBoxResult.toy.description}
              </p>
            </div>

            {/* Real World Privilege Reward */}
            <div className="p-3 bg-gradient-to-r from-pink-50 to-rose-50 border border-pink-100 rounded-xl mb-5">
              <span className="text-5xs text-pink-600 font-black uppercase">
                🏷️ 现实特权卡兑换凭证
              </span>
              <p className="text-xs font-extrabold text-rose-600 mt-1">
                {openedBoxResult.privilege}
              </p>
              <p className="text-5xs text-rose-400 mt-1">
                * 该通知已自动发送并保存到【信箱与奖状】，请拿去给爸爸妈妈看哦！
              </p>
            </div>

            <button
              onClick={handleCloseOverlay}
              className="w-full text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 py-2 rounded-xl transition"
            >
              太棒啦！收进珍藏柜
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
