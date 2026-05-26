export interface Task {
  id: string;
  category: "语文" | "数学" | "英语" | "舞蹈" | "早睡" | "早起";
  name: string;
  secret: string;
  points: number;
}

export interface TaskStatus {
  taskId: string;
  completed: boolean;
  completedAt?: string; // ISO date string
}

export interface DailyRecord {
  date: string; // YYYY-MM-DD
  isWeekend: boolean;
  tasks: TaskStatus[];
  completedCount: number;
}

export interface CollectibleToy {
  id: string;
  name: string;
  description: string;
  icon: string; // SVG path or name
  color: string;
  unlockedAt?: string;
}

export interface MailMessage {
  id: string;
  sender: "爸妈" | "系统" | "小猫咪";
  content: string;
  sentAt: string;
  isRead: boolean;
  bonusPoints?: number;
  approvedBoxId?: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlockedAt?: string;
  type: "academic" | "habit" | "special";
}

export interface AppState {
  points: number;
  magicFish: number; // 魔法小鱼干 (retro-sign cards)
  attendanceBadges: number; // 全勤徽章
  selectedToyIds: string[];
  records: { [date: string]: DailyRecord };
  messages: MailMessage[];
  badges: Badge[];
  currentDate: string; // Fake date string for testing, e.g., "2026-05-25"
  userRole: "child" | "parent";
}
