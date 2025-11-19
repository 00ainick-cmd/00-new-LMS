// Company Management Types

export interface Company {
  id: string;
  name: string;
  logo?: string;
  primaryColor?: string;
  secondaryColor?: string;
  part145Number: string;
  address: string;
  phone: string;
  email: string;
  totalSeats: number;
  usedSeats: number;
  createdAt: Date;
  welcomeEmailTemplate?: string;
}

export interface Department {
  id: string;
  companyId: string;
  name: string;
  managerId?: string;
  employeeCount: number;
}

export interface Employee {
  id: string;
  companyId: string;
  departmentId?: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'admin' | 'manager' | 'employee';
  status: 'active' | 'inactive' | 'pending';
  hireDate: Date;
  jobTitle: string;
  avatar?: string;
  // Progress & Gamification
  totalXP: number;
  level: number;
  completedCourses: number;
  currentStreak: number;
  highScore: number;
}

export interface TrainingPath {
  id: string;
  companyId: string;
  name: string;
  description: string;
  courses: string[];
  requiredForRoles: string[];
  dueDate?: Date;
  isRequired: boolean;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  duration: number; // in minutes
  xpReward: number;
  category: string;
  modules: Module[];
}

export interface Module {
  id: string;
  courseId: string;
  title: string;
  type: 'video' | 'quiz' | 'document' | 'interactive';
  duration: number;
  xpReward: number;
}

export interface EmployeeProgress {
  employeeId: string;
  courseId: string;
  status: 'not_started' | 'in_progress' | 'completed';
  progress: number; // 0-100
  startedAt?: Date;
  completedAt?: Date;
  score?: number;
  xpEarned: number;
}

export interface Certification {
  id: string;
  employeeId: string;
  courseId: string;
  issuedAt: Date;
  expiresAt?: Date;
  certificateNumber: string;
  status: 'valid' | 'expiring_soon' | 'expired';
}

export interface ComplianceReport {
  id: string;
  companyId: string;
  generatedAt: Date;
  reportType: 'part145' | 'audit' | 'training_summary';
  data: ComplianceData;
}

export interface ComplianceData {
  totalEmployees: number;
  compliantEmployees: number;
  pendingCertifications: number;
  expiredCertifications: number;
  completionRate: number;
  departmentBreakdown: DepartmentCompliance[];
}

export interface DepartmentCompliance {
  departmentId: string;
  departmentName: string;
  totalEmployees: number;
  compliantEmployees: number;
  completionRate: number;
}

export interface AuditLog {
  id: string;
  companyId: string;
  userId: string;
  action: string;
  details: string;
  timestamp: Date;
  ipAddress?: string;
}

export interface BulkImportResult {
  totalRecords: number;
  successfulImports: number;
  failedImports: number;
  errors: ImportError[];
}

export interface ImportError {
  row: number;
  field: string;
  message: string;
}

// Dashboard Stats
export interface DashboardStats {
  seatUsage: {
    total: number;
    used: number;
    available: number;
  };
  completion: {
    totalCourses: number;
    completedCourses: number;
    inProgress: number;
    averageScore: number;
  };
  compliance: {
    compliantPercentage: number;
    expiringCerts: number;
    overdueTraining: number;
  };
  companyHighScore: number;
  topPerformers: LeaderboardEntry[];
}

export interface LeaderboardEntry {
  employeeId: string;
  employeeName: string;
  avatar?: string;
  department: string;
  xp: number;
  level: number;
  rank: number;
}

// Onboarding
export interface OnboardingState {
  step: number;
  companyProfile: Partial<Company>;
  departments: Department[];
  trainingPaths: TrainingPath[];
  importedUsers: Partial<Employee>[];
  brandingComplete: boolean;
  welcomeEmailCustomized: boolean;
}
