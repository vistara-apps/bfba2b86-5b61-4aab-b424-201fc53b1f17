export interface User {
  userId: string;
  walletAddress: string;
  username: string;
  profilePicture?: string;
  learningPaths: string[];
  guilds: string[];
  achievements: string[];
  tokens: number;
}

export interface Course {
  courseId: string;
  title: string;
  description: string;
  creatorId: string;
  modules: Module[];
  totalTasks: number;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  estimatedHours: number;
  price?: number; // Price in USDC
}

export interface Module {
  moduleId: string;
  courseId: string;
  title: string;
  description: string;
  tasks: Task[];
  order: number;
}

export interface Task {
  taskId: string;
  moduleId: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'completed';
  assignedToUserId?: string;
  dueDate?: string;
  priority: 'low' | 'medium' | 'high';
  estimatedMinutes: number;
}

export interface Achievement {
  achievementId: string;
  userId: string;
  courseId?: string;
  credentialType: 'course_completion' | 'module_completion' | 'skill_badge' | 'community_contribution';
  title: string;
  description: string;
  timestamp: string;
  nftContractAddress?: string;
  tokenId?: string;
  metadata: {
    imageUrl: string;
    attributes: Array<{
      trait_type: string;
      value: string;
    }>;
  };
}

export interface Guild {
  guildId: string;
  name: string;
  description: string;
  members: string[];
  creatorId: string;
  category: string;
  isPublic: boolean;
  memberCount: number;
  createdAt: string;
}

export interface PomodoroSession {
  sessionId: string;
  userId: string;
  taskId?: string;
  duration: number; // in minutes
  startTime: string;
  endTime?: string;
  completed: boolean;
}

export interface TeacherStats {
  totalStudents: number;
  activeCourses: number;
  completionRate: number;
  averageRating: number;
  tokensDistributed: number;
}

export interface PaymentRequest {
  courseId: string;
  amount: number; // Amount in USDC
  recipient: string; // Wallet address
  metadata?: {
    courseName: string;
    studentAddress: string;
  };
}

export interface PaymentResponse {
  transactionHash: string;
  status: 'pending' | 'confirmed' | 'failed';
  amount: number;
  courseId: string;
  timestamp: string;
  blockNumber?: number;
  gasUsed?: string;
}

export interface X402PaymentFlow {
  initializePayment: (request: PaymentRequest) => Promise<PaymentResponse>;
  confirmTransaction: (transactionHash: string) => Promise<PaymentResponse>;
  handleError: (error: any) => void;
}
