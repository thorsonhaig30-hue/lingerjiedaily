import React, { useState } from "react";
import { Send, Star, ShieldAlert, Award, Gift, ChevronRight, CheckCircle2, MessageCircle, RefreshCw } from "lucide-react";
import { MailMessage } from "../types";
import { playSuccessChime } from "../utils/sound";

interface ParentPortalProps {
  points: number;
  attendanceBadges: number;
  magicFish: number;
  onSendMessage: (senderId: "爸妈", content: string, bonusPoints?: number, bonusBadge?: number, bonusFish?: number) => void;
  onResetPoints: (targetPoints: number) => void;
  onAddAttendanceBadge: (count: number) => void;
  onAddMagicFish: (count: number) => void;
}

export const ParentPortal: React.FC<ParentPortalProps> = ({
  points,
  attendanceBadges,
  magicFish,
  onSendMessage,
  onResetPoints,
  onAddAttendanceBadge,
  onAddMagicFish
}) => {
  const [commentText, setCommentText] = useState("");
  const [bonusPointsSelect, setBonusPointsSelect] = useState(0);
  const [bonusBadgeSelect, setBonusBadgeSelect] = useState(0);
  const [bonusFishSelect, setBonusFishSelect] = useState(0);
  const [isSuccess, setIsSuccess] = useState(false);

  // Ready-to-use praise templates to assist parents typing
  const templates = [
    "灵儿姐，你今天的字写得实在太帅气工整了！真是个练字小天才！✍️",
    "宝贝！你刚才舞蹈踢腿练习得像一只骄傲优雅的小白天鹅！爸爸妈妈为你狂赞！🩰",
    "今天的口算题完成得极其专心、一气呵成！自律的极速旋风！🧩",
    "爱劳动的好孩子！今天按时洗漱并且把小课桌整理得闪闪发亮！做得漂亮！🧼",
    "按时躺下让小猫也早早入睡啦。灵儿姐真是个懂得自律和爱护宠物的棒宝贝！🌙",
  ];

  const handleSendPraise = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;

    onSendMessage(
      "爸妈",
      commentText.trim(),
      bonusPointsSelect > 0 ? bonusPointsSelect : undefined,
      bonusBadgeSelect > 0 ? bonusBadgeSelect : undefined,
      bonusFishSelect > 0 ? bonusFishSelect : undefined
    );

    // Apply sound cue
    playSuccessChime();

    // Show success banner
    setIsSuccess(true);
    setCommentText("");
    setBonusPointsSelect(0);
    setBonusBadgeSelect(0);
    setBonusFishSelect(0);

    setTimeout(() => {
      setIsSuccess(false);
    }, 4000);
  };

  const selectTemplate = (text: string) => {
    setCommentText(text);
  };

  // Mock completion record for the week to draw a cute SVG chart
  const weeklyData = [
    { day: "周一", rate: 80, badge: true },
    { day: "周二", rate: 90, badge: true },
    { day: "周三", rate: 100, badge: true },
    { day: "周四", rate: 70, badge: false },
    { day: "周五", rate: 100, badge: true },
    { day: "周六", rate: 100, isWeekend: true, badge: false },
    { day: "周日", rate: 80, isWeekend: true, badge: false }
  ];

  return (
    <div id="parent-portal" className="space-y-6 select-none">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-[#FFFDF9] to-[#E2F0CB] rounded-3xl p-5 border border-amber-200/50 shadow-sm relative overflow-hidden">
        <div className="absolute right-[-10px] top-[-10px] text-amber-200/20 text-7xl select-none font-bold">后台</div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-1.5">
              🔑 灵儿姐专属日常・家长督导后台
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
              爸爸妈妈可以在这里收阅灵儿姐今天的完成度报告，亲自撰写表扬夸奖信加温鼓励，或者给她分配一些特权、补签鱼干！
            </p>
          </div>
          <div className="flex gap-2">
            <span className="text-3xs bg-amber-100 hover:bg-amber-200 text-amber-800 font-extrabold px-3 py-1.5 rounded-full border border-amber-200/50 shadow-2xs">
              🔒 督导端・安全授权中
            </span>
          </div>
        </div>
      </div>

      {/* Main Column Split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left/Middle Column - Send Letter with Attached Prizes */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs">
            <div className="pb-2 border-b border-rose-50 mb-4">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                📬 撰写鼓励夸奖信（小猫传达）
              </span>
            </div>

            {isSuccess && (
              <div className="p-3 mb-4 bg-emerald-50 text-emerald-800 rounded-2xl text-2xs font-bold border border-emerald-100 flex items-center gap-2 animate-bounce">
                <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                <span>猫咪已经咕噜地叼起信件，一路小跑送给灵儿姐啦！奖励附件已实时派发入仓！🐱 💌</span>
              </div>
            )}

            <form onSubmit={handleSendPraise} className="space-y-4">
              {/* Encouraging content text-area */}
              <div className="space-y-1.5">
                <label className="text-3xs font-extrabold text-slate-500 uppercase">
                  写下你的爱心评语 / 鼓励（实时送到信箱）：
                </label>
                <textarea
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="在这里写点什么来表扬灵儿姐今天的卓越进步吧..."
                  rows={3}
                  className="w-full text-xs p-3.5 bg-slate-50 border border-slate-100 focus:border-amber-200 focus:bg-white rounded-2xl outline-none transition"
                />
              </div>

              {/* Template Selectors */}
              <div className="space-y-1.5">
                <span className="text-4xs font-extrabold text-slate-400 uppercase block">
                  💡 快速套入爱意文案评语模板：
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {templates.map((text, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => selectTemplate(text)}
                      className="text-4xs font-semibold bg-slate-50 hover:bg-amber-50 border border-slate-200/50 hover:border-amber-200 text-slate-600 rounded-xl px-2.5 py-1.5 transition text-left line-clamp-1 max-w-[280px]"
                    >
                      {text}
                    </button>
                  ))}
                </div>
              </div>

              {/* Reward attachments */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                
                {/* Score bonus */}
                <div className="p-3 bg-rose-50/20 border border-rose-100/30 rounded-2xl flex flex-col justify-between">
                  <span className="text-4xs font-extrabold text-rose-500 uppercase">
                    附加：自律积分金奖励
                  </span>
                  <select
                    value={bonusPointsSelect}
                    onChange={(e) => setBonusPointsSelect(Number(e.target.value))}
                    className="mt-2 text-2xs p-1.5 bg-white border border-rose-100 rounded-xl font-bold outline-none text-rose-600"
                  >
                    <option value={0}>无特殊加分</option>
                    <option value={5}>奖励 +5 积分 🪙</option>
                    <option value={10}>奖励 +10 积分 🪙</option>
                    <option value={20}>奖励 +20 积分 👑</option>
                  </select>
                </div>

                {/* Attendance Badge */}
                <div className="p-3 bg-purple-50/20 border border-purple-100/30 rounded-2xl flex flex-col justify-between">
                  <span className="text-4xs font-extrabold text-purple-500 uppercase">
                    附加：发放全勤勋章
                  </span>
                  <select
                    value={bonusBadgeSelect}
                    onChange={(e) => setBonusBadgeSelect(Number(e.target.value))}
                    className="mt-2 text-2xs p-1.5 bg-white border border-purple-100 rounded-xl font-bold outline-none text-purple-600"
                  >
                    <option value={0}>不发放全勤徽章</option>
                    <option value={1}>发放 1 枚徽章 👑</option>
                    <option value={2}>发放 2 枚徽章 👑</option>
                  </select>
                </div>

                {/* Magic fish supplement card */}
                <div className="p-3 bg-emerald-50/20 border border-emerald-100/30 rounded-2xl flex flex-col justify-between">
                  <span className="text-4xs font-extrabold text-emerald-500 uppercase">
                    附加：发放补签鱼干
                  </span>
                  <select
                    value={bonusFishSelect}
                    onChange={(e) => setBonusFishSelect(Number(e.target.value))}
                    className="mt-2 text-2xs p-1.5 bg-white border border-emerald-100 rounded-xl font-bold outline-none text-emerald-600"
                  >
                    <option value={0}>不发放补签卡</option>
                    <option value={1}>追加 1 根小鱼干 🐟</option>
                    <option value={2}>追加 2 根小鱼干 🐟</option>
                  </select>
                </div>

              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={!commentText.trim()}
                className={`w-full py-2.5 rounded-xl font-bold text-xs text-white transition flex items-center justify-center gap-1.5 shadow-sm transform active:scale-95 ${
                  commentText.trim()
                    ? "bg-gradient-to-r from-amber-500 to-rose-400 hover:from-amber-600 hover:to-rose-500 cursor-pointer"
                    : "bg-slate-200 text-slate-400 cursor-not-allowed"
                }`}
              >
                <Send size={14} />
                猫咪叼卡：立刻飞鸽传信 🐾
              </button>
            </form>
          </div>
        </div>

        {/* Right Column: Weekly Stats Monitor and Manual override Controls */}
        <div className="space-y-4">
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs">
            <div className="pb-2 border-b border-rose-50 mb-3">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                📊 第一周自律系数监控表
              </span>
            </div>

            {/* Micro SVG-based Bar chart representation */}
            <div className="bg-slate-50 rounded-2xl p-4 border border-slate-100 relative">
              <div className="flex justify-between items-center text-5xs text-slate-400 mb-2 font-bold uppercase">
                <span>自律指数 (最近7天完成率)</span>
                <span className="text-amber-500">平均: 88%</span>
              </div>

              {/* Mini responsive column block */}
              <div className="h-28 flex items-end justify-between gap-1.5 pt-3.5 border-b border-slate-200">
                {weeklyData.map((d, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center group relative cursor-help">
                    {/* Tooltip bubble details */}
                    <div className="absolute top-[-26px] scale-0 group-hover:scale-100 bg-slate-800 text-white rounded text-5xs py-0.5 px-1 bg-opacity-95 font-bold transition duration-200 z-10 whitespace-nowrap">
                      完成度: {d.rate}%
                    </div>

                    {/* Bar Pillar */}
                    <div 
                      style={{ height: `${d.rate}%` }}
                      className={`w-full rounded-t-lg transition-all duration-1000 ${
                        d.rate === 100 
                          ? "bg-gradient-to-t from-emerald-400 to-emerald-300" 
                          : d.rate >= 80 
                          ? "bg-gradient-to-t from-amber-400 to-amber-300"
                          : "bg-gradient-to-t from-rose-400 to-rose-300"
                      }`}
                    />
                    
                    {/* Perfect Crown indicator */}
                    {d.badge && (
                      <span className="absolute top-[-10px] text-3xs text-yellow-500 animate-bounce">👑</span>
                    )}
                  </div>
                ))}
              </div>

              {/* Horizontal Day indices */}
              <div className="flex justify-between text-5xs text-slate-400 font-bold mt-1.5 px-0.5">
                {weeklyData.map((d, idx) => (
                  <span key={idx} className={d.isWeekend ? "text-emerald-600 font-black" : ""}>
                    {d.day}
                  </span>
                ))}
              </div>
            </div>

            {/* Fast calibration Override */}
            <div className="mt-4 pt-4 border-t border-slate-100 space-y-3">
              <span className="text-5xs font-black text-slate-400 flex items-center gap-1.5 uppercase">
                ⚙️ 设备手动快调控制台 (用于测试纠偏)
              </span>

              {/* Set custom level */}
              <div className="flex items-center justify-between gap-2 text-2xs">
                <span className="text-slate-600">任意更改总积分:</span>
                <div className="flex items-center gap-1">
                  {[120, 480, 990, 1020].map((val) => (
                    <button
                      key={val}
                      onClick={() => onResetPoints(val)}
                      className="py-1 px-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded text-3xs font-mono transition"
                    >
                      {val}分
                    </button>
                  ))}
                </div>
              </div>

              {/* Increment buttons */}
              <div className="grid grid-cols-2 gap-2 text-2xs pt-1.5">
                <button
                  onClick={() => onAddAttendanceBadge(1)}
                  className="p-2 bg-purple-50 hover:bg-purple-100 text-purple-700 border border-purple-100 rounded-xl font-bold flex items-center justify-center gap-1 text-4xs transition"
                >
                  <Award size={11} /> 增发徽章 +1 枚
                </button>
                <button
                  onClick={() => onAddMagicFish(1)}
                  className="p-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 rounded-xl font-bold flex items-center justify-center gap-1 text-4xs transition"
                >
                  <Gift size={11} /> 增发小鱼干 +1 根
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
