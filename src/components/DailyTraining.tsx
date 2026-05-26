import React from "react";
import { Check, Flame, Award, HelpCircle, RefreshCw, Calendar, Sparkles } from "lucide-react";
import { Task, DailyRecord } from "../types";
import { DEFAULT_TASKS } from "../data";
import { playMeow, playSuccessChime } from "../utils/sound";

interface DailyTrainingProps {
  currentRecord: DailyRecord;
  points: number;
  magicFish: number;
  isWeekend: boolean;
  onToggleTask: (taskId: string) => void;
  onApplyRetroSign: (taskId: string) => void;
  onToggleWeekend: () => void;
}

export const DailyTraining: React.FC<DailyTrainingProps> = ({
  currentRecord,
  points,
  magicFish,
  isWeekend,
  onToggleTask,
  onApplyRetroSign,
  onToggleWeekend
}) => {
  // Determine weekend task list transformations
  const getWeekendTaskLabel = (task: Task) => {
    if (!isWeekend) return task.name;

    // Is weekend: transform specific tasks
    if (task.id.includes("hw")) {
      return `【周末大作战】✨ 自助复习、阅读或整理小书桌！`;
    }
    if (task.id === "sleep_early") {
      return `【周末甜梦】22:00 前安稳躺下休息（舒适休整 🌙）`;
    }
    if (task.id === "wake_early") {
      return `【周末舒享】7:30 起床唤醒猫咪（不限晨跑 ☀️）`;
    }
    return task.name;
  };

  const getWeekendTaskSecret = (task: Task) => {
    if (!isWeekend) return task.secret;
    if (task.id.includes("hw")) {
      return "周末大作战！把大块作业化整为零，或者是看本漫画奖赏自己！";
    }
    if (task.id === "sleep_early") {
      return "周末晚上可以和小猫咪说悄悄话，早点休息，明天有动力！";
    }
    if (task.id === "wake_early") {
      return "自然醒并伸个大大的懒腰，摸摸猫咪跟它握握手！";
    }
    return task.secret;
  };

  // Group tasks by category
  const categories = ["语文", "数学", "英语", "舞蹈", "早睡", "早起"];

  const getTasksByCategory = (category: string) => {
    return DEFAULT_TASKS.filter((t) => t.category === category);
  };

  return (
    <div id="daily-training" className="space-y-6">
      {/* Banner Card */}
      <div className="bg-gradient-to-r from-[#FFF4E0] to-[#FFEDEB] rounded-3xl p-5 border border-rose-100/60 shadow-sm relative overflow-hidden">
        <div className="absolute right-[-20px] top-[-10px] text-pink-200/40 text-8xl pointer-events-none select-none font-bold">每日</div>
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              📋 今日自律修炼场
              {isWeekend && (
                <span className="text-xs bg-emerald-100 text-emerald-700 py-0.5 px-2.5 rounded-full font-semibold animate-pulse">
                  🏖️ 周末放松模式中
                </span>
              )}
            </h2>
            <p className="text-xs text-slate-500 mt-1.5 leading-relaxed max-w-xl">
              灵儿姐，点击完成每一项微小修炼，欺骗自己的大脑，小猫咪就会发出“喵呜”笑声并增送你 
              <span className="font-bold text-rose-500 font-mono text-sm"> 2 </span>积分哦！
            </p>
          </div>

          {/* Interactive Toggle for Weekend or Standard mode */}
          <div className="flex items-center gap-2 self-start md:self-center">
            <button
              onClick={onToggleWeekend}
              className={`flex items-center gap-1.5 py-1.5 px-3 rounded-2xl text-xs font-semibold transition-all shadow-sm ${
                isWeekend 
                  ? "bg-amber-100 hover:bg-amber-200 text-amber-700 border border-amber-200" 
                  : "bg-slate-100 hover:bg-slate-200 text-slate-600 border border-slate-200"
              }`}
            >
              <Calendar size={13} />
              切换为 {isWeekend ? "📁 工作日清单" : "✨ 周末放松模式"}
            </button>
          </div>
        </div>

        {/* Quick Progress Indicator */}
        <div className="mt-4 pt-4 border-t border-rose-200/30 flex justify-between items-center text-xs">
          <div className="flex items-center gap-1.5 text-slate-600">
            <Flame size={14} className="text-rose-500 animate-pulse" />
            <span>今日修炼进度: </span>
            <span className="font-bold text-slate-800 font-mono">
              {currentRecord.tasks.filter(t => t.completed).length} / 11
            </span>
          </div>
          <div className="flex items-center gap-3 text-slate-600">
            <div className="flex items-center gap-1 text-slate-700 bg-white/70 py-1 px-2.5 rounded-xl">
              <span>🐟 魔法小鱼干 (补签卡): </span>
              <span className="font-bold text-emerald-600 font-mono text-xs">{magicFish}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Categories */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {categories.map((category) => {
          const catTasks = getTasksByCategory(category);
          
          // Style map based on categories
          const themeMap: { [key: string]: { bg: string, border: string, text: string, bgBadge: string } } = {
            "语文": { bg: "bg-[#FFF0F2]", border: "border-rose-100", text: "text-rose-600", bgBadge: "bg-rose-200/60" },
            "数学": { bg: "bg-[#E6F4FF]", border: "border-blue-100", text: "text-blue-600", bgBadge: "bg-blue-200/60" },
            "英语": { bg: "bg-[#F9F0FF]", border: "border-purple-100", text: "text-purple-600", bgBadge: "bg-purple-200/60" },
            "舞蹈": { bg: "bg-[#F6FFED]", border: "border-green-100", text: "text-green-600", bgBadge: "bg-green-200/60" },
            "早睡": { bg: "bg-[#FFFBE6]", border: "border-amber-100", text: "text-amber-600", bgBadge: "bg-amber-200/60" },
            "早起": { bg: "bg-[#FCFFE6]", border: "border-lime-100", text: "text-lime-600", bgBadge: "bg-lime-200/60" },
          };
          const style = themeMap[category] || { bg: "bg-slate-50", border: "border-slate-100", text: "text-slate-600", bgBadge: "bg-slate-200" };

          return (
            <div 
              key={category} 
              className={`rounded-3xl p-5 border ${style.border} ${style.bg} shadow-xs flex flex-col justify-between`}
            >
              {/* Category Header */}
              <div className="flex items-center justify-between mb-4">
                <span className={`text-base font-bold ${style.text} flex items-center gap-1.5`}>
                  {category === "语文" && "📖"}
                  {category === "数学" && "🧮"}
                  {category === "英语" && "🔤"}
                  {category === "舞蹈" && "💃"}
                  {category === "早睡" && "🌙"}
                  {category === "早起" && "☀️"}
                  {category} 专属修炼
                </span>
                <span className={`text-2xs px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${style.text} ${style.bgBadge}`}>
                  {isWeekend && (category === "早睡" || category === "早起" || category.includes("作业")) ? "周末特免" : "标准打卡"}
                </span>
              </div>

              {/* Tasks List */}
              <div className="space-y-3.5 flex-1">
                {catTasks.map((task) => {
                  const taskStatus = currentRecord.tasks.find((t) => t.taskId === task.id);
                  const isCompleted = taskStatus?.completed || false;
                  const label = getWeekendTaskLabel(task);
                  const secret = getWeekendTaskSecret(task);

                  return (
                    <div 
                      key={task.id} 
                      className={`p-3 bg-white hover:bg-white/95 rounded-2xl border border-slate-100 transition-all flex flex-col justify-between shadow-xs relative ${
                        isCompleted ? "border-emerald-100 bg-emerald-50/10" : ""
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {/* Custom paw checkbox */}
                        <button
                          onClick={() => {
                            onToggleTask(task.id);
                          }}
                          className={`w-7 h-7 rounded-full flex items-center justify-center cursor-pointer transition-all border shrink-0 ${
                            isCompleted
                              ? "bg-gradient-to-br from-emerald-400 to-teal-500 text-white border-transparent"
                              : "border-slate-200 hover:border-pink-300 hover:bg-pink-50/40"
                          }`}
                        >
                          {isCompleted ? (
                            <Check size={14} strokeWidth={3.5} />
                          ) : (
                            <span className="text-2xs text-slate-300">🐾</span>
                          )}
                        </button>

                        <div className="flex-1 min-w-0 pr-1">
                          <p className={`text-xs font-semibold leading-relaxed transition-colors ${
                            isCompleted ? "text-slate-400 line-through decoration-slate-300" : "text-slate-700"
                          }`}>
                            {label}
                          </p>
                          
                          {/* Brain Tricking Secret Trigger */}
                          <div className="mt-1.5 flex items-center gap-1">
                            <span className="text-3xs font-bold text-indigo-500 bg-indigo-50 px-1.5 py-0.5 rounded">
                              🧠 微自律启动秘诀
                            </span>
                            <span className="text-3xs text-slate-400 font-medium truncate max-w-[210px] md:max-w-xs" title={secret}>
                              {secret}
                            </span>
                          </div>
                        </div>

                        {/* Points Badge */}
                        <div className="text-right shrink-0">
                          <span className="inline-block text-2xs font-bold text-rose-500 font-mono bg-rose-50/60 px-1.5 py-0.5 rounded-lg border border-rose-100/30">
                            +{task.points}分
                          </span>
                        </div>
                      </div>

                      {/* Retro-check/Supplement using Magic Fish Bone */}
                      {!isCompleted && (
                        <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-3xs text-slate-400 font-medium">
                            未完成？可以用小鱼干悄悄补签哦
                          </span>
                          <button
                            onClick={() => onApplyRetroSign(task.id)}
                            className="text-3xs font-semibold bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-100 py-0.5 px-2 rounded-lg flex items-center gap-0.5 transition"
                          >
                            <span>🐟 补签一记</span>
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Retro-info Modal description or helpful tip */}
      <div className="p-4 bg-indigo-50/40 border border-indigo-100/50 rounded-2xl text-2xs text-indigo-700 flex items-start gap-2.5 leading-relaxed">
        <HelpCircle size={15} className="text-indigo-500 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold">✨ 温馨小秘贴：</span>
          工作日自律打卡不可缺席。如果生病、舞蹈演出或在外旅游而遗憾中断，不要失落！
          在 <span className="font-bold">【信箱与奖状】</span> 里，可以用积攒的 <span className="font-bold text-amber-600">全勤荣誉徽章 👑</span> 兑换 
          <span className="font-bold text-emerald-600">“魔法小鱼干” 🐟</span>。一根小鱼干就能在这里一键补签任何习惯，让灵儿姐无惧断更，永远动力满满，喵呜~
        </div>
      </div>
    </div>
  );
};
