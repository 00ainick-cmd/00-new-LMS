import { Company, Department, Employee, TrainingPath, Course, EmployeeProgress, Certification, AuditLog, DashboardStats } from '@/types';

export const mockCompany: Company = {
  id: 'comp-001',
  name: 'SkyTech Aviation Services',
  logo: '/logo.png',
  primaryColor: '#2563eb',
  secondaryColor: '#00ff88',
  part145Number: 'EASA.145.1234',
  address: '123 Aviation Way, Phoenix, AZ 85001',
  phone: '+1 (555) 123-4567',
  email: 'training@skytechaviation.com',
  totalSeats: 150,
  usedSeats: 127,
  createdAt: new Date('2023-01-15'),
  welcomeEmailTemplate: 'Welcome to SkyTech Aviation Training Platform!'
};

export const mockDepartments: Department[] = [
  { id: 'dept-001', companyId: 'comp-001', name: 'Avionics', managerId: 'emp-001', employeeCount: 32 },
  { id: 'dept-002', companyId: 'comp-001', name: 'Structures', managerId: 'emp-010', employeeCount: 28 },
  { id: 'dept-003', companyId: 'comp-001', name: 'Powerplant', managerId: 'emp-020', employeeCount: 35 },
  { id: 'dept-004', companyId: 'comp-001', name: 'Quality Assurance', managerId: 'emp-030', employeeCount: 18 },
  { id: 'dept-005', companyId: 'comp-001', name: 'Safety & Compliance', managerId: 'emp-040', employeeCount: 14 },
];

export const mockEmployees: Employee[] = [
  {
    id: 'emp-001',
    companyId: 'comp-001',
    departmentId: 'dept-001',
    email: 'john.smith@skytechaviation.com',
    firstName: 'John',
    lastName: 'Smith',
    role: 'manager',
    status: 'active',
    hireDate: new Date('2019-03-15'),
    jobTitle: 'Avionics Lead',
    totalXP: 15420,
    level: 24,
    completedCourses: 18,
    currentStreak: 12,
    highScore: 98
  },
  {
    id: 'emp-002',
    companyId: 'comp-001',
    departmentId: 'dept-001',
    email: 'sarah.johnson@skytechaviation.com',
    firstName: 'Sarah',
    lastName: 'Johnson',
    role: 'employee',
    status: 'active',
    hireDate: new Date('2020-07-22'),
    jobTitle: 'Avionics Technician',
    totalXP: 12850,
    level: 21,
    completedCourses: 15,
    currentStreak: 7,
    highScore: 95
  },
  {
    id: 'emp-003',
    companyId: 'comp-001',
    departmentId: 'dept-002',
    email: 'mike.wilson@skytechaviation.com',
    firstName: 'Mike',
    lastName: 'Wilson',
    role: 'employee',
    status: 'active',
    hireDate: new Date('2021-01-10'),
    jobTitle: 'Structures Technician',
    totalXP: 18200,
    level: 27,
    completedCourses: 22,
    currentStreak: 21,
    highScore: 100
  },
  {
    id: 'emp-004',
    companyId: 'comp-001',
    departmentId: 'dept-003',
    email: 'emily.davis@skytechaviation.com',
    firstName: 'Emily',
    lastName: 'Davis',
    role: 'employee',
    status: 'active',
    hireDate: new Date('2020-11-05'),
    jobTitle: 'Powerplant Technician',
    totalXP: 14100,
    level: 23,
    completedCourses: 17,
    currentStreak: 5,
    highScore: 92
  },
  {
    id: 'emp-005',
    companyId: 'comp-001',
    departmentId: 'dept-004',
    email: 'david.brown@skytechaviation.com',
    firstName: 'David',
    lastName: 'Brown',
    role: 'employee',
    status: 'active',
    hireDate: new Date('2019-08-20'),
    jobTitle: 'QA Inspector',
    totalXP: 16750,
    level: 25,
    completedCourses: 20,
    currentStreak: 15,
    highScore: 97
  },
  {
    id: 'emp-006',
    companyId: 'comp-001',
    departmentId: 'dept-001',
    email: 'lisa.anderson@skytechaviation.com',
    firstName: 'Lisa',
    lastName: 'Anderson',
    role: 'employee',
    status: 'active',
    hireDate: new Date('2022-02-14'),
    jobTitle: 'Junior Avionics Tech',
    totalXP: 8500,
    level: 15,
    completedCourses: 10,
    currentStreak: 3,
    highScore: 88
  },
  {
    id: 'emp-007',
    companyId: 'comp-001',
    departmentId: 'dept-002',
    email: 'james.martinez@skytechaviation.com',
    firstName: 'James',
    lastName: 'Martinez',
    role: 'employee',
    status: 'pending',
    hireDate: new Date('2024-01-08'),
    jobTitle: 'Structures Apprentice',
    totalXP: 1200,
    level: 3,
    completedCourses: 2,
    currentStreak: 2,
    highScore: 75
  },
  {
    id: 'emp-008',
    companyId: 'comp-001',
    departmentId: 'dept-003',
    email: 'jennifer.taylor@skytechaviation.com',
    firstName: 'Jennifer',
    lastName: 'Taylor',
    role: 'employee',
    status: 'active',
    hireDate: new Date('2021-06-30'),
    jobTitle: 'Senior Powerplant Tech',
    totalXP: 19800,
    level: 29,
    completedCourses: 24,
    currentStreak: 30,
    highScore: 99
  },
  {
    id: 'emp-009',
    companyId: 'comp-001',
    departmentId: 'dept-005',
    email: 'robert.thomas@skytechaviation.com',
    firstName: 'Robert',
    lastName: 'Thomas',
    role: 'manager',
    status: 'active',
    hireDate: new Date('2018-04-12'),
    jobTitle: 'Safety Manager',
    totalXP: 21500,
    level: 31,
    completedCourses: 26,
    currentStreak: 45,
    highScore: 100
  },
  {
    id: 'emp-010',
    companyId: 'comp-001',
    departmentId: 'dept-002',
    email: 'patricia.white@skytechaviation.com',
    firstName: 'Patricia',
    lastName: 'White',
    role: 'manager',
    status: 'active',
    hireDate: new Date('2017-09-25'),
    jobTitle: 'Structures Lead',
    totalXP: 22100,
    level: 32,
    completedCourses: 27,
    currentStreak: 18,
    highScore: 98
  },
];

export const mockTrainingPaths: TrainingPath[] = [
  {
    id: 'tp-001',
    companyId: 'comp-001',
    name: 'Part 145 Fundamentals',
    description: 'Essential training for all maintenance personnel',
    courses: ['course-001', 'course-002', 'course-003'],
    requiredForRoles: ['employee', 'manager'],
    isRequired: true
  },
  {
    id: 'tp-002',
    companyId: 'comp-001',
    name: 'Human Factors Training',
    description: 'Annual human factors and safety training',
    courses: ['course-004', 'course-005'],
    requiredForRoles: ['employee', 'manager'],
    dueDate: new Date('2024-12-31'),
    isRequired: true
  },
  {
    id: 'tp-003',
    companyId: 'comp-001',
    name: 'Advanced Avionics',
    description: 'Specialized avionics systems training',
    courses: ['course-006', 'course-007', 'course-008'],
    requiredForRoles: [],
    isRequired: false
  },
  {
    id: 'tp-004',
    companyId: 'comp-001',
    name: 'Leadership Development',
    description: 'Management and leadership skills',
    courses: ['course-009', 'course-010'],
    requiredForRoles: ['manager'],
    isRequired: true
  },
];

export const mockCourses: Course[] = [
  {
    id: 'course-001',
    title: 'Part 145 Regulations Overview',
    description: 'Comprehensive overview of EASA Part 145 requirements',
    duration: 120,
    xpReward: 500,
    category: 'Compliance',
    modules: []
  },
  {
    id: 'course-002',
    title: 'Quality Management Systems',
    description: 'Understanding and implementing QMS in aviation maintenance',
    duration: 90,
    xpReward: 400,
    category: 'Quality',
    modules: []
  },
  {
    id: 'course-003',
    title: 'Documentation & Records',
    description: 'Proper maintenance documentation practices',
    duration: 60,
    xpReward: 300,
    category: 'Compliance',
    modules: []
  },
  {
    id: 'course-004',
    title: 'Human Factors in Aviation',
    description: 'Understanding human performance and limitations',
    duration: 180,
    xpReward: 600,
    category: 'Safety',
    modules: []
  },
  {
    id: 'course-005',
    title: 'Fatigue Risk Management',
    description: 'Managing fatigue in maintenance operations',
    duration: 45,
    xpReward: 250,
    category: 'Safety',
    modules: []
  },
];

export const mockCertifications: Certification[] = [
  {
    id: 'cert-001',
    employeeId: 'emp-001',
    courseId: 'course-001',
    issuedAt: new Date('2024-01-15'),
    expiresAt: new Date('2025-01-15'),
    certificateNumber: 'CERT-2024-001',
    status: 'valid'
  },
  {
    id: 'cert-002',
    employeeId: 'emp-002',
    courseId: 'course-001',
    issuedAt: new Date('2023-11-20'),
    expiresAt: new Date('2024-02-20'),
    certificateNumber: 'CERT-2023-156',
    status: 'expiring_soon'
  },
  {
    id: 'cert-003',
    employeeId: 'emp-003',
    courseId: 'course-004',
    issuedAt: new Date('2023-06-10'),
    expiresAt: new Date('2024-01-10'),
    certificateNumber: 'CERT-2023-089',
    status: 'expired'
  },
];

export const mockAuditLogs: AuditLog[] = [
  {
    id: 'log-001',
    companyId: 'comp-001',
    userId: 'emp-009',
    action: 'USER_CREATED',
    details: 'New employee James Martinez added to Structures department',
    timestamp: new Date('2024-01-08T09:15:00'),
    ipAddress: '192.168.1.100'
  },
  {
    id: 'log-002',
    companyId: 'comp-001',
    userId: 'emp-001',
    action: 'COURSE_COMPLETED',
    details: 'John Smith completed Part 145 Regulations Overview with score 98%',
    timestamp: new Date('2024-01-15T14:30:00'),
    ipAddress: '192.168.1.101'
  },
  {
    id: 'log-003',
    companyId: 'comp-001',
    userId: 'emp-009',
    action: 'REPORT_GENERATED',
    details: 'Part 145 Compliance Report generated for Q4 2023',
    timestamp: new Date('2024-01-02T10:00:00'),
    ipAddress: '192.168.1.100'
  },
  {
    id: 'log-004',
    companyId: 'comp-001',
    userId: 'emp-010',
    action: 'TRAINING_ASSIGNED',
    details: 'Human Factors Training assigned to Structures department',
    timestamp: new Date('2024-01-05T11:45:00'),
    ipAddress: '192.168.1.102'
  },
  {
    id: 'log-005',
    companyId: 'comp-001',
    userId: 'emp-001',
    action: 'CERTIFICATE_ISSUED',
    details: 'Certificate CERT-2024-001 issued for Part 145 Regulations Overview',
    timestamp: new Date('2024-01-15T14:35:00'),
    ipAddress: '192.168.1.101'
  },
];

export const mockDashboardStats: DashboardStats = {
  seatUsage: {
    total: 150,
    used: 127,
    available: 23
  },
  completion: {
    totalCourses: 285,
    completedCourses: 198,
    inProgress: 45,
    averageScore: 87
  },
  compliance: {
    compliantPercentage: 89,
    expiringCerts: 12,
    overdueTraining: 5
  },
  companyHighScore: 847500,
  topPerformers: [
    { employeeId: 'emp-009', employeeName: 'Robert Thomas', department: 'Safety & Compliance', xp: 21500, level: 31, rank: 1 },
    { employeeId: 'emp-010', employeeName: 'Patricia White', department: 'Structures', xp: 22100, level: 32, rank: 2 },
    { employeeId: 'emp-008', employeeName: 'Jennifer Taylor', department: 'Powerplant', xp: 19800, level: 29, rank: 3 },
    { employeeId: 'emp-003', employeeName: 'Mike Wilson', department: 'Structures', xp: 18200, level: 27, rank: 4 },
    { employeeId: 'emp-005', employeeName: 'David Brown', department: 'Quality Assurance', xp: 16750, level: 25, rank: 5 },
  ]
};
