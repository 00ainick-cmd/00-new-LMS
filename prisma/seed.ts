import { PrismaClient, UserRole, SubscriptionType, BadgeCategory } from "@prisma/client"
import { hash } from "crypto"

const prisma = new PrismaClient()

// Simple password hash function (use bcrypt in production)
function hashPassword(password: string): string {
  return hash("sha256", password)
}

async function main() {
  console.log("Starting seed...")

  // Clear existing data
  await prisma.userAssessment.deleteMany()
  await prisma.userBadge.deleteMany()
  await prisma.userProgress.deleteMany()
  await prisma.assessment.deleteMany()
  await prisma.module.deleteMany()
  await prisma.course.deleteMany()
  await prisma.badge.deleteMany()
  await prisma.user.deleteMany()
  await prisma.company.deleteMany()

  console.log("Cleared existing data")

  // Create Companies
  const companies = await Promise.all([
    prisma.company.create({
      data: {
        name: "Tech Corp",
        subscriptionType: SubscriptionType.ENTERPRISE,
        seatLimit: 100,
        activeSince: new Date("2023-01-15"),
      },
    }),
    prisma.company.create({
      data: {
        name: "StartupXYZ",
        subscriptionType: SubscriptionType.PREMIUM,
        seatLimit: 25,
        activeSince: new Date("2023-06-01"),
      },
    }),
    prisma.company.create({
      data: {
        name: "SmallBiz Inc",
        subscriptionType: SubscriptionType.BASIC,
        seatLimit: 10,
        activeSince: new Date("2024-01-01"),
      },
    }),
  ])

  console.log(`Created ${companies.length} companies`)

  // Create Users
  const users = await Promise.all([
    // Admin users
    prisma.user.create({
      data: {
        email: "admin@techcorp.com",
        passwordHash: hashPassword("admin123"),
        firstName: "John",
        lastName: "Admin",
        role: UserRole.ADMIN,
        companyId: companies[0].id,
      },
    }),
    prisma.user.create({
      data: {
        email: "admin@startupxyz.com",
        passwordHash: hashPassword("admin123"),
        firstName: "Sarah",
        lastName: "Manager",
        role: UserRole.ADMIN,
        companyId: companies[1].id,
      },
    }),
    // Student users
    prisma.user.create({
      data: {
        email: "alice@techcorp.com",
        passwordHash: hashPassword("student123"),
        firstName: "Alice",
        lastName: "Johnson",
        role: UserRole.STUDENT,
        companyId: companies[0].id,
      },
    }),
    prisma.user.create({
      data: {
        email: "bob@techcorp.com",
        passwordHash: hashPassword("student123"),
        firstName: "Bob",
        lastName: "Smith",
        role: UserRole.STUDENT,
        companyId: companies[0].id,
      },
    }),
    prisma.user.create({
      data: {
        email: "carol@startupxyz.com",
        passwordHash: hashPassword("student123"),
        firstName: "Carol",
        lastName: "Williams",
        role: UserRole.STUDENT,
        companyId: companies[1].id,
      },
    }),
    prisma.user.create({
      data: {
        email: "dave@smallbiz.com",
        passwordHash: hashPassword("student123"),
        firstName: "Dave",
        lastName: "Brown",
        role: UserRole.STUDENT,
        companyId: companies[2].id,
      },
    }),
  ])

  console.log(`Created ${users.length} users`)

  // Create Courses
  const courses = await Promise.all([
    prisma.course.create({
      data: {
        title: "Introduction to JavaScript",
        description: "Learn the fundamentals of JavaScript programming",
        category: "Programming",
        githubPath: "courses/javascript-intro",
        orderIndex: 1,
        isPublished: true,
      },
    }),
    prisma.course.create({
      data: {
        title: "React Fundamentals",
        description: "Master the basics of React.js",
        category: "Frontend",
        githubPath: "courses/react-fundamentals",
        orderIndex: 2,
        isPublished: true,
      },
    }),
    prisma.course.create({
      data: {
        title: "Node.js Backend Development",
        description: "Build scalable backend applications with Node.js",
        category: "Backend",
        githubPath: "courses/nodejs-backend",
        orderIndex: 3,
        isPublished: true,
      },
    }),
    prisma.course.create({
      data: {
        title: "Database Design with PostgreSQL",
        description: "Learn database design and SQL with PostgreSQL",
        category: "Database",
        githubPath: "courses/postgresql-design",
        orderIndex: 4,
        isPublished: true,
      },
    }),
    prisma.course.create({
      data: {
        title: "Advanced TypeScript",
        description: "Deep dive into TypeScript features",
        category: "Programming",
        githubPath: "courses/typescript-advanced",
        orderIndex: 5,
        isPublished: false,
      },
    }),
  ])

  console.log(`Created ${courses.length} courses`)

  // Create Modules for each course
  const moduleData = [
    // JavaScript course modules
    { courseId: courses[0].id, title: "Variables and Data Types", orderIndex: 1, estimatedMinutes: 30 },
    { courseId: courses[0].id, title: "Functions and Scope", orderIndex: 2, estimatedMinutes: 45 },
    { courseId: courses[0].id, title: "Arrays and Objects", orderIndex: 3, estimatedMinutes: 60 },
    { courseId: courses[0].id, title: "DOM Manipulation", orderIndex: 4, estimatedMinutes: 45 },
    { courseId: courses[0].id, title: "Async JavaScript", orderIndex: 5, estimatedMinutes: 60 },
    // React course modules
    { courseId: courses[1].id, title: "React Components", orderIndex: 1, estimatedMinutes: 45 },
    { courseId: courses[1].id, title: "State and Props", orderIndex: 2, estimatedMinutes: 60 },
    { courseId: courses[1].id, title: "React Hooks", orderIndex: 3, estimatedMinutes: 75 },
    { courseId: courses[1].id, title: "Context API", orderIndex: 4, estimatedMinutes: 45 },
    // Node.js course modules
    { courseId: courses[2].id, title: "Node.js Basics", orderIndex: 1, estimatedMinutes: 30 },
    { courseId: courses[2].id, title: "Express.js Framework", orderIndex: 2, estimatedMinutes: 60 },
    { courseId: courses[2].id, title: "RESTful APIs", orderIndex: 3, estimatedMinutes: 75 },
    { courseId: courses[2].id, title: "Authentication", orderIndex: 4, estimatedMinutes: 90 },
    // PostgreSQL course modules
    { courseId: courses[3].id, title: "SQL Basics", orderIndex: 1, estimatedMinutes: 45 },
    { courseId: courses[3].id, title: "Table Design", orderIndex: 2, estimatedMinutes: 60 },
    { courseId: courses[3].id, title: "Queries and Joins", orderIndex: 3, estimatedMinutes: 75 },
  ]

  const modules = await Promise.all(
    moduleData.map((module) =>
      prisma.module.create({
        data: {
          ...module,
          description: `Learn about ${module.title.toLowerCase()}`,
          githubPath: `modules/${module.title.toLowerCase().replace(/\s+/g, "-")}`,
          isPublished: true,
        },
      })
    )
  )

  console.log(`Created ${modules.length} modules`)

  // Create Badges
  const badges = await Promise.all([
    prisma.badge.create({
      data: {
        name: "First Steps",
        description: "Complete your first module",
        pointValue: 10,
        category: BadgeCategory.COMPLETION,
        iconClass: "star",
        requirement: "Complete 1 module",
      },
    }),
    prisma.badge.create({
      data: {
        name: "Course Champion",
        description: "Complete an entire course",
        pointValue: 50,
        category: BadgeCategory.COMPLETION,
        iconClass: "trophy",
        requirement: "Complete all modules in a course",
      },
    }),
    prisma.badge.create({
      data: {
        name: "Week Warrior",
        description: "Learn for 7 consecutive days",
        pointValue: 25,
        category: BadgeCategory.STREAK,
        iconClass: "flame",
        requirement: "7 day learning streak",
      },
    }),
    prisma.badge.create({
      data: {
        name: "Perfect Score",
        description: "Get 100% on an assessment",
        pointValue: 30,
        category: BadgeCategory.ACHIEVEMENT,
        iconClass: "award",
        requirement: "Score 100% on any assessment",
      },
    }),
    prisma.badge.create({
      data: {
        name: "Speed Learner",
        description: "Complete a module in half the estimated time",
        pointValue: 20,
        category: BadgeCategory.ACHIEVEMENT,
        iconClass: "zap",
        requirement: "Complete module in < 50% estimated time",
      },
    }),
    prisma.badge.create({
      data: {
        name: "Early Adopter",
        description: "One of the first 100 users",
        pointValue: 100,
        category: BadgeCategory.SPECIAL,
        iconClass: "gift",
        requirement: "Special badge for early users",
      },
    }),
  ])

  console.log(`Created ${badges.length} badges`)

  // Create Assessments
  const assessments = await Promise.all([
    prisma.assessment.create({
      data: {
        moduleId: modules[0].id, // Variables and Data Types
        title: "JavaScript Variables Quiz",
        description: "Test your knowledge of JavaScript variables and data types",
        passingScore: 70,
        timeLimit: 15,
        isPublished: true,
        questions: [
          {
            id: "q1",
            type: "multiple_choice",
            question: "Which keyword is used to declare a constant in JavaScript?",
            options: ["var", "let", "const", "static"],
            correctAnswer: "const",
            points: 10,
          },
          {
            id: "q2",
            type: "multiple_choice",
            question: "What is the typeof null in JavaScript?",
            options: ["null", "undefined", "object", "number"],
            correctAnswer: "object",
            points: 10,
          },
          {
            id: "q3",
            type: "true_false",
            question: "JavaScript is a statically typed language.",
            correctAnswer: false,
            points: 10,
          },
        ],
      },
    }),
    prisma.assessment.create({
      data: {
        moduleId: modules[5].id, // React Components
        title: "React Components Quiz",
        description: "Test your understanding of React components",
        passingScore: 70,
        timeLimit: 20,
        isPublished: true,
        questions: [
          {
            id: "q1",
            type: "multiple_choice",
            question: "What is the correct way to create a functional component?",
            options: [
              "function Component() { return <div /> }",
              "class Component { render() { return <div /> } }",
              "const Component = <div />",
              "new Component()",
            ],
            correctAnswer: "function Component() { return <div /> }",
            points: 10,
          },
          {
            id: "q2",
            type: "multiple_choice",
            question: "What file extension is commonly used for React components?",
            options: [".js", ".jsx", ".ts", "All of the above"],
            correctAnswer: "All of the above",
            points: 10,
          },
        ],
      },
    }),
    prisma.assessment.create({
      data: {
        moduleId: modules[13].id, // SQL Basics
        title: "SQL Fundamentals Quiz",
        description: "Test your SQL knowledge",
        passingScore: 75,
        timeLimit: 25,
        isPublished: true,
        questions: [
          {
            id: "q1",
            type: "multiple_choice",
            question: "Which SQL command is used to retrieve data?",
            options: ["GET", "FETCH", "SELECT", "RETRIEVE"],
            correctAnswer: "SELECT",
            points: 10,
          },
          {
            id: "q2",
            type: "multiple_choice",
            question: "Which clause is used to filter results?",
            options: ["WHERE", "FILTER", "HAVING", "LIMIT"],
            correctAnswer: "WHERE",
            points: 10,
          },
        ],
      },
    }),
  ])

  console.log(`Created ${assessments.length} assessments`)

  // Create UserProgress
  const progressData = [
    { userId: users[2].id, moduleId: modules[0].id, completionPercentage: 100, timeSpent: 1800 },
    { userId: users[2].id, moduleId: modules[1].id, completionPercentage: 100, timeSpent: 2700 },
    { userId: users[2].id, moduleId: modules[2].id, completionPercentage: 75, timeSpent: 2400 },
    { userId: users[3].id, moduleId: modules[0].id, completionPercentage: 100, timeSpent: 2100 },
    { userId: users[3].id, moduleId: modules[1].id, completionPercentage: 50, timeSpent: 1350 },
    { userId: users[4].id, moduleId: modules[5].id, completionPercentage: 100, timeSpent: 2700 },
    { userId: users[4].id, moduleId: modules[6].id, completionPercentage: 80, timeSpent: 2880 },
    { userId: users[5].id, moduleId: modules[9].id, completionPercentage: 100, timeSpent: 1500 },
  ]

  await Promise.all(
    progressData.map((progress) =>
      prisma.userProgress.create({
        data: {
          ...progress,
          lastAccessed: new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000),
        },
      })
    )
  )

  console.log(`Created ${progressData.length} user progress records`)

  // Create UserBadges
  const userBadgeData = [
    { userId: users[2].id, badgeId: badges[0].id, pointsEarned: badges[0].pointValue },
    { userId: users[2].id, badgeId: badges[5].id, pointsEarned: badges[5].pointValue },
    { userId: users[3].id, badgeId: badges[0].id, pointsEarned: badges[0].pointValue },
    { userId: users[4].id, badgeId: badges[0].id, pointsEarned: badges[0].pointValue },
    { userId: users[4].id, badgeId: badges[2].id, pointsEarned: badges[2].pointValue },
    { userId: users[5].id, badgeId: badges[0].id, pointsEarned: badges[0].pointValue },
  ]

  await Promise.all(
    userBadgeData.map((ub) =>
      prisma.userBadge.create({
        data: {
          ...ub,
          earnedAt: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000),
        },
      })
    )
  )

  console.log(`Created ${userBadgeData.length} user badges`)

  // Create UserAssessments
  const userAssessmentData = [
    { userId: users[2].id, assessmentId: assessments[0].id, score: 100, attempts: 1, passed: true },
    { userId: users[3].id, assessmentId: assessments[0].id, score: 70, attempts: 2, passed: true },
    { userId: users[4].id, assessmentId: assessments[1].id, score: 90, attempts: 1, passed: true },
    { userId: users[5].id, assessmentId: assessments[2].id, score: 60, attempts: 1, passed: false },
  ]

  await Promise.all(
    userAssessmentData.map((ua) =>
      prisma.userAssessment.create({
        data: {
          ...ua,
          completedAt: ua.passed ? new Date(Date.now() - Math.random() * 14 * 24 * 60 * 60 * 1000) : null,
          answers: [
            { questionId: "q1", answer: "const", isCorrect: true },
            { questionId: "q2", answer: "object", isCorrect: true },
          ],
        },
      })
    )
  )

  console.log(`Created ${userAssessmentData.length} user assessments`)

  console.log("Seed completed successfully!")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
