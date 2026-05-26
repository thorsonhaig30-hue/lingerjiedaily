import React, { useState, useEffect } from "react";
import { Sparkles, Calendar, Award, Mail, Heart, LayoutDashboard, ChevronLeft, Shield, CheckCircle2 } from "lucide-react";
import { Task, DailyRecord, CollectibleToy, MailMessage, Badge, AppState } from "./types";
import { DEFAULT_TASKS, INITIAL_MESSAGES, ALL_BADGES } from "./data";
import { CatMascot } from "./components/CatMascot";
import { DailyTraining } from "./components/DailyTraining";
import { CatHome } from "./components/CatHome";
import { MailAndAwards } from "./components/MailAndAwards";
import { LingerProgress } from "./components/LingerProgress";
import { ParentPortal } from "./components/ParentPortal";
import { playMeow, playPurr, playSuccessChime } from "./utils/sound";

export default function App() {
  // Load state from local storage or fall back to high-fidelity initial defaults
  const [state, setState] = useState<AppState>(() => {
    try {
      const saved = localStorage.getItem("linger_routine_state_v2");
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.warn("Could not parse saved state:", e);
    }

    // Default Starting Values
    const todayStr = "2026-05-25"; // Matches metadata local time coordinate
    
    // Create initial standard checklist record
    const initialTasksStatus = DEFAULT_TASKS.map((t) => ({
      taskId: t.id,
      completed: false
    }));

    const initialRecord: DailyRecord = {
      date: todayStr,
      isWeekend: false,
      tasks: initialTasksStatus,
      completedCount: 0
    };

    return {
      points: 120, // Pre-populating 120 points so they instantly see 1 short-term toy earned and progress on the Wishing Tree!
      magicFish: 1, // 1 supplementary fishtail card
      attendanceBadges: 2, // 2 Attendance Badges
      selectedToyIds: ["toy_yarn"], // E.g., Yarn ball is already collected!
      records: {
        [todayStr]: initialRecord
      },
      messages: INITIAL_MESSAGES,
      badges: [ALL_BADGES[0]], // Start with the first badge unlocked to look lively
      currentDate: todayStr,
      userRole: "child"
    };
  });

  // Track currently active module ("dashboard" means the 4 Big Buttons, else we slide into details)
  const [activeModule, setActiveModule] = useState<"dashboard" | "training" | "home" | "mail" | "progress">("dashboard");

  // Save state on any update
  useEffect(() => {
    localStorage.setItem("linger_routine_state_v2", JSON.stringify(state));
  }, [state]);

  const todayStr = state.currentDate;
  const currentRecord = state.records[todayStr] || {
    date: todayStr,
    isWeekend: false,
    tasks: DEFAULT_TASKS.map((t) => ({ taskId: t.id, completed: false })),
    completedCount: 0
  };

  // Check if early sleep was marked, which can trigger cat mascot sleeping!
  const isSleeping = currentRecord.tasks.find((t) => t.taskId === "sleep_early")?.completed || false;

  // Toggle tasks and handle point updates
  const handleToggleTask = (taskId: string) => {
    const record = { ...currentRecord };
    const taskIndex = record.tasks.findIndex((t) => t.taskId === taskId);
    if (taskIndex === -1) return;

    const taskSpec = DEFAULT_TASKS.find((t) => t.id === taskId);
    if (!taskSpec) return;

    const previouslyCompleted = record.tasks[taskIndex].completed;
    const nextCompleted = !previouslyCompleted;

    record.tasks[taskIndex].completed = nextCompleted;
    record.tasks[taskIndex].completedAt = nextCompleted ? new Date().toISOString() : undefined;
    record.completedCount = record.tasks.filter((t) => t.completed).length;

    // Calculate score difference
    const pointsDiff = nextCompleted ? taskSpec.points : -taskSpec.points;
    const nextPoints = Math.max(0, state.points + pointsDiff);

    // Dynamic Meow trigger
    if (nextCompleted) {
      playMeow();
    } else {
      playPurr();
    }

    // Auto rewards trigger: Check for perfect day (e.g. all 11 tasks done) to award full attendance badge + system mail
    let badgeReward = 0;
    let extraLetters: MailMessage[] = [];
    const absoluteMaxCompleted = record.tasks.length;

    if (nextCompleted && record.completedCount === absoluteMaxCompleted) {
      badgeReward = 1; // +1 badge
      playSuccessChime();

      // Send congratulations mail
      extraLetters.push({
        id: `full_complete_praise_${Date.now()}`,
        sender: "小猫咪",
        content: `太尊贵了！灵儿姐在今天完美达成了 11 个自律修炼大满贯！恭喜赢得 👑【全勤荣誉勋章】1枚！可以在信箱里等额兑换小鱼干补签卡，么么哒，继续保持，喵呜！💖`,
        sentAt: new Date().toISOString(),
        isRead: false
      });
    }

    setState((prev) => ({
      ...prev,
      points: nextPoints,
      attendanceBadges: prev.attendanceBadges + badgeReward,
      records: {
        ...prev.records,
        [todayStr]: record
      },
      messages: extraLetters.length > 0 ? [...extraLetters, ...prev.messages] : prev.messages
    }));
  };

  // Magic supplemental retroactive check
  const handleApplyRetroSign = (taskId: string) => {
    if (state.magicFish <= 0) {
      alert("灵儿姐，你现在没有魔法小鱼干了哦！可以用全勤荣誉徽章去【信箱与奖状】兑换噢！🐾");
      return;
    }

    const record = { ...currentRecord };
    const taskIndex = record.tasks.findIndex((t) => t.taskId === taskId);
    if (taskIndex === -1) return;

    const taskSpec = DEFAULT_TASKS.find((t) => t.id === taskId);
    if (!taskSpec) return;

    // Complete the task!
    record.tasks[taskIndex].completed = true;
    record.tasks[taskIndex].completedAt = new Date().toISOString();
    record.completedCount = record.tasks.filter((t) => t.completed).length;

    const pointsDiff = taskSpec.points;
    const nextPoints = state.points + pointsDiff;

    playSuccessChime();

    setState((prev) => ({
      ...prev,
      points: nextPoints,
      magicFish: Math.max(0, prev.magicFish - 1),
      records: {
        ...prev.records,
        [todayStr]: record
      }
    }));
  };

  // Toggle mock weekend relaxation mode
  const handleToggleWeekend = () => {
    const record = { ...currentRecord };
    record.isWeekend = !record.isWeekend;

    setState((prev) => ({
      ...prev,
      records: {
        ...prev.records,
        [todayStr]: record
      }
    }));
    playPurr();
  };

  // Unlock toy collectible
  const handleUnlockToy = (toyId: string, privilegeName: string) => {
    // Avoid double unlocking
    if (state.selectedToyIds.includes(toyId)) return;

    setState((prev) => ({
      ...prev,
      selectedToyIds: [...prev.selectedToyIds, toyId]
    }));
  };

  // Recieving parents praise letter
  const handleAddMessage = (msg: MailMessage) => {
    setState((prev) => ({
      ...prev,
      messages: [msg, ...prev.messages]
    }));
  };

  // Reading mail
  const handleReadMessage = (id: string) => {
    setState((prev) => {
      const updated = prev.messages.map((m) => {
        if (m.id === id) {
          return { ...m, isRead: true };
        }
        return m;
      });
      return { ...prev, messages: updated };
    });
  };

  // Collect bonus attachments inside letters
  const handleClaimMailBonus = (id: string, bonus: number) => {
    setState((prev) => {
      const updatedMessages = prev.messages.map((m) => {
        if (m.id === id) {
          // zero out so it can't be claimed twice
          return { ...m, bonusPoints: undefined, isRead: true };
        }
        return m;
      });
      return {
        ...prev,
        points: prev.points + bonus,
        messages: updatedMessages
      };
    });
    playSuccessChime();
  };

  // Convert Badge -> Retro-sign small fish bone
  const handleExchangeBadgeForFish = () => {
    if (state.attendanceBadges <= 0) return;

    setState((prev) => ({
      ...prev,
      attendanceBadges: Math.max(0, prev.attendanceBadges - 1),
      magicFish: prev.magicFish + 1
    }));
    playSuccessChime();
  };

  // Parent Portal triggers
  const handleParentPublishMessage = (
    senderId: "爸妈",
    content: string,
    bonusPoints?: number,
    bonusBadge?: number,
    bonusFish?: number
  ) => {
    const msgId = `parent_praise_${Date.now()}`;
    const newMsg: MailMessage = {
      id: msgId,
      sender: senderId,
      content,
      sentAt: new Date().toISOString(),
      isRead: false,
      bonusPoints
    };

    setState((prev) => ({
      ...prev,
      attendanceBadges: prev.attendanceBadges + (bonusBadge || 0),
      magicFish: prev.magicFish + (bonusFish || 0),
      messages: [newMsg, ...prev.messages]
    }));
  };

  const handleResetPoints = (targetPoints: number) => {
    setState((prev) => ({
      ...prev,
      points: targetPoints
    }));
    playSuccessChime();
  };

  const handleAddAttendanceBadge = (count: number) => {
    setState((prev) => ({
      ...prev,
      attendanceBadges: prev.attendanceBadges + count
    }));
    playSuccessChime();
  };

  const handleAddMagicFish = (count: number) => {
    setState((prev) => ({
      ...prev,
      magicFish: prev.magicFish + count
    }));
    playSuccessChime();
  };

  // Quick state clear/reset for demo
  const handleClearAllState = () => {
    if (window.confirm("确认要重置所有日常数据和手办收藏重新开始吗？🐾")) {
      localStorage.removeItem("linger_routine_state_v2");
      window.location.reload();
    }
  };

  const activeUnreadCount = state.messages.filter((m) => !m.isRead).length;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-800 font-sans pb-12 transition-all">
      
      {/* Upper Universal Navigation Header */}
      <header className="bg-white border-b border-rose-50 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-5xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <div 
            onClick={() => setActiveModule("dashboard")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-pink-300 to-rose-400 flex items-center justify-center text-white font-black text-xl shadow-xs group-hover:rotate-6 transition">
              🐾
            </div>
            <div>
              <h1 className="text-sm font-bold text-slate-800 tracking-tight flex items-center gap-1">
                小日常 <span className="text-3xs font-extrabold text-pink-500 bg-pink-50 px-1.5 py-0.5 rounded-full">Linger 2.0</span>
              </h1>
              <p className="text-5xs text-slate-400 font-extrabold uppercase tracking-widest mt-0.5">
                Micro-habit companion for Linger
              </p>
            </div>
          </div>

          {/* Quick Stats Capsule & Role Switcher */}
          <div className="flex items-center gap-3">
            {/* Display Balance score */}
            <div className="bg-[#FAF8F5] py-1 px-3 rounded-full border border-rose-100 flex items-center gap-1.5 font-mono text-xs shadow-3xs">
              <span className="text-sm">🪙</span>
              <span className="font-extrabold text-slate-700">积分:</span>
              <span className="font-black text-rose-500">{state.points}</span>
            </div>

            {/* Role switch toggle */}
            <div className="bg-slate-100 p-0.5 rounded-full flex border border-slate-200">
              <button
                onClick={() => {
                  setState((prev) => ({ ...prev, userRole: "child" }));
                  playPurr();
                }}
                className={`py-1 px-3 rounded-full text-4xs font-bold transition-all flex items-center gap-1 ${
                  state.userRole === "child"
                    ? "bg-white text-slate-800 shadow-2xs"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                👧 灵儿姐
              </button>
              <button
                onClick={() => {
                  setState((prev) => ({ ...prev, userRole: "parent" }));
                  playPurr();
                }}
                className={`py-1 px-3 rounded-full text-4xs font-bold transition-all flex items-center gap-1 ${
                  state.userRole === "parent"
                    ? "bg-white text-slate-800 shadow-2xs"
                    : "text-slate-400 hover:text-slate-600"
                }`}
              >
                🔑 爸妈
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Primary Container Layout */}
      <main className="max-w-5xl mx-auto px-4 pt-6 space-y-6">
        
        {/* If Parent Role selected, completely render parent panel overlay to keep screens divided */}
        {state.userRole === "parent" ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-dashed border-slate-200">
              <span className="text-2xs font-extrabold text-indigo-700 uppercase tracking-wider flex items-center gap-1">
                🛡️ 您当前处于家长督导端
              </span>
              <button
                onClick={() => {
                  setState((prev) => ({ ...prev, userRole: "child" }));
                  setActiveModule("dashboard");
                }}
                className="text-4xs font-bold text-slate-500 hover:text-indigo-600 bg-white border border-slate-100 py-1 px-2.5 rounded-xl block shadow-3xs"
              >
                返回灵儿姐视图
              </button>
            </div>

            <ParentPortal
              points={state.points}
              attendanceBadges={state.attendanceBadges}
              magicFish={state.magicFish}
              onSendMessage={handleParentPublishMessage}
              onResetPoints={handleResetPoints}
              onAddAttendanceBadge={handleAddAttendanceBadge}
              onAddMagicFish={handleAddMagicFish}
            />
          </div>
        ) : (
          /* CHILD LINGER MODE */
          <div className="space-y-6">
            
            {/* ALWAYS ACTIVE: The amazing, lovable Mascot placed at top center of dashboard to welcome Linger */}
            <div className="flex flex-col items-center justify-center pt-2">
              <CatMascot 
                points={state.points} 
                sleeping={isSleeping}
                onInteracted={() => playPurr()}
              />
            </div>

            {/* DASHBOARD GRID: 4 Core Giant Action Blocks (Macaron Colors) */}
            {activeModule === "dashboard" ? (
              <div className="space-y-6">
                
                {/* Visual slogan banner */}
                <div className="text-center max-w-md mx-auto space-y-1">
                  <h2 className="text-lg font-black text-slate-800 tracking-tight flex items-center justify-center gap-1.5">
                    ✨ 灵儿姐的快乐基地 🎉
                  </h2>
                  <p className="text-xs text-slate-500 leading-normal font-medium">
                    今天也要元气满满！点击进入【今日修炼】做任务，或者去【猫咪小窝】兑换你梦寐以求的盲盒勋章吧！
                  </p>
                </div>

                {/* The 4 Magic Square Blocks Layout */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  
                  {/* BLOCK 1: 今日修炼 */}
                  <div
                    onClick={() => {
                      setActiveModule("training");
                      playPurr();
                    }}
                    className="cursor-pointer group relative overflow-hidden bg-gradient-to-br from-[#FFF0F2] via-[#FFF5F6] to-rose-50/20 border border-rose-100 hover:border-rose-300 rounded-3xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between aspect-square"
                  >
                    <div className="absolute right-[-10px] top-[-5px] text-rose-200/20 text-6xl select-none font-bold">01</div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-pink-300 to-rose-400 text-white flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition duration-300">
                      📋
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-800">今日修炼</h3>
                      <p className="text-5xs text-slate-400 mt-1 uppercase font-bold tracking-widest">
                        Daily Training Center
                      </p>
                      <span className="inline-block mt-3 bg-rose-100/60 text-rose-600 text-5xs px-2.5 py-0.5 rounded-full font-extrabold shadow-3xs">
                        11微习惯清爽打卡
                      </span>
                    </div>
                  </div>

                  {/* BLOCK 2: 猫咪小窝 */}
                  <div
                    onClick={() => {
                      setActiveModule("home");
                      playPurr();
                    }}
                    className="cursor-pointer group relative overflow-hidden bg-gradient-to-br from-[#FFFCE8] via-[#FFFEFA] to-amber-50/20 border border-amber-100 hover:border-amber-300 rounded-3xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between aspect-square"
                  >
                    <div className="absolute right-[-10px] top-[-5px] text-amber-200/20 text-6xl select-none font-bold">02</div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FFE28C] to-[#FFAA46] text-white flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition duration-300">
                      🐱
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-800">猫咪小窝</h3>
                      <p className="text-5xs text-slate-400 mt-1 uppercase font-bold tracking-widest">
                        Kitten Comfort Nest
                      </p>
                      <span className="inline-block mt-3 bg-amber-100/60 text-[#D87D38] text-5xs px-2.5 py-0.5 rounded-full font-extrabold shadow-3xs">
                        积分盲盒兑手办
                      </span>
                    </div>
                  </div>

                  {/* BLOCK 3: 信箱与奖状 */}
                  <div
                    onClick={() => {
                      setActiveModule("mail");
                      playPurr();
                    }}
                    className="cursor-pointer group relative overflow-hidden bg-gradient-to-br from-[#FDF0FF] via-[#FDF9FF] to-purple-50/20 border border-purple-100 hover:border-purple-300 rounded-3xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between aspect-square"
                  >
                    <div className="absolute right-[-10px] top-[-5px] text-purple-200/20 text-6xl select-none font-bold">03</div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#D6BBFF] to-purple-400 text-white flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition duration-300 relative">
                      ✉️
                      {activeUnreadCount > 0 && (
                        <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[9px] font-bold text-white">
                          {activeUnreadCount}
                        </span>
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-800">信箱与奖状</h3>
                      <p className="text-5xs text-slate-400 mt-1 uppercase font-bold tracking-widest">
                        Praise Mailbox & Awards
                      </p>
                      <span className="inline-block mt-3 bg-purple-100/60 text-purple-600 text-5xs px-2.5 py-0.5 rounded-full font-extrabold shadow-3xs">
                        爸妈夸奖 & 补签卡
                      </span>
                    </div>
                  </div>

                  {/* BLOCK 4: 灵儿进度条 */}
                  <div
                    onClick={() => {
                      setActiveModule("progress");
                      playPurr();
                    }}
                    className="cursor-pointer group relative overflow-hidden bg-gradient-to-br from-[#EBFDFF] via-[#F4FDFF] to-cyan-50/20 border border-cyan-100 hover:border-cyan-300 rounded-3xl p-5 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between aspect-square"
                  >
                    <div className="absolute right-[-10px] top-[-5px] text-cyan-200/20 text-6xl select-none font-bold">04</div>
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#9EE5E6] to-cyan-400 text-white flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition duration-300">
                      🌳
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-800">灵儿进度条</h3>
                      <p className="text-5xs text-slate-400 mt-1 uppercase font-bold tracking-widest">
                        Grand Wish Progress tree
                      </p>
                      <span className="inline-block mt-3 bg-cyan-100/60 text-cyan-600 text-5xs px-2.5 py-0.5 rounded-full font-extrabold shadow-3xs">
                        1000分满奖章大计
                      </span>
                    </div>
                  </div>

                </div>

                {/* Help tip card or quick reset */}
                <div className="flex justify-between items-center bg-slate-50 p-3 rounded-2xl border border-slate-200/50 text-4xs text-slate-400">
                  <span>* 离下一个100分盲盒还差: {100 - (state.points % 100)} 积分。加油，灵儿姐！</span>
                  <button 
                    onClick={handleClearAllState}
                    className="text-slate-300 hover:text-slate-500 font-bold transition underline underline-offset-2"
                  >
                    清除重置App数据重新玩
                  </button>
                </div>
              </div>
            ) : (
              /* DETAILED VIEW EXPANSION SLIDE-INS */
              <div className="space-y-4 animate-fade-in duration-300">
                {/* Back button */}
                <button
                  onClick={() => {
                    setActiveModule("dashboard");
                    playPurr();
                  }}
                  className="flex items-center gap-1 font-extrabold text-2xs text-slate-500 hover:text-pink-500 bg-white border border-slate-100 px-3.5 py-1.5 rounded-2xl shadow-3xs cursor-pointer transition active:scale-95 self-start"
                >
                  <ChevronLeft size={14} strokeWidth={3} />
                  返回四大基地大本营
                </button>

                {/* Sub-modules router switch */}
                {activeModule === "training" && (
                  <DailyTraining
                    currentRecord={currentRecord}
                    points={state.points}
                    magicFish={state.magicFish}
                    isWeekend={currentRecord.isWeekend}
                    onToggleTask={handleToggleTask}
                    onApplyRetroSign={handleApplyRetroSign}
                    onToggleWeekend={handleToggleWeekend}
                  />
                )}

                {activeModule === "home" && (
                  <CatHome
                    points={state.points}
                    magicFish={state.magicFish}
                    unlockedToyIds={state.selectedToyIds}
                    onUnlockToy={handleUnlockToy}
                    onAddMessage={handleAddMessage}
                  />
                )}

                {activeModule === "mail" && (
                  <MailAndAwards
                    messages={state.messages}
                    badges={state.badges}
                    attendanceBadges={state.attendanceBadges}
                    magicFish={state.magicFish}
                    onReadMessage={handleReadMessage}
                    onClaimMailBonus={handleClaimMailBonus}
                    onExchangeBadgeForFish={handleExchangeBadgeForFish}
                  />
                )}

                {activeModule === "progress" && (
                  <LingerProgress points={state.points} />
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
