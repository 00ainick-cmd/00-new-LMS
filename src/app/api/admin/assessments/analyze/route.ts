import { NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"
import {
  LessonPlanAnalysis,
  LearningObjective,
  VocabularyTerm,
  GameStyleRecommendation,
} from "@/types"
import { DifficultyLevel, GameStyle } from "@prisma/client"

// Lesson Plan Analyzer Agent
class LessonPlanAnalyzer {
  private content: string
  private title: string

  constructor(title: string, content: string) {
    this.title = title
    this.content = content
  }

  async analyze(): Promise<LessonPlanAnalysis> {
    const objectives = this.extractObjectives()
    const vocabulary = this.extractVocabulary()
    const suggestedQuestionTypes = this.suggestQuestionTypes(objectives)
    const suggestedDifficulty = this.determineDifficulty()
    const topicCategories = this.categorizeTopics()
    const gameStyleRecommendations = this.recommendGameStyles(objectives, vocabulary)

    return {
      title: this.title,
      objectives,
      vocabulary,
      suggestedQuestionTypes,
      suggestedDifficulty,
      estimatedQuestionCount: objectives.length * 10 + vocabulary.length * 5,
      topicCategories,
      gameStyleRecommendations,
    }
  }

  private extractObjectives(): LearningObjective[] {
    const objectives: LearningObjective[] = []
    const content = this.content.toLowerCase()

    // Common learning objective patterns
    const patterns = [
      /students?\s+will\s+(?:be\s+able\s+to\s+)?([^.]+)/gi,
      /objectives?:?\s*([^.]+)/gi,
      /by\s+the\s+end[^,]*,\s*([^.]+)/gi,
      /learn(?:ing)?\s+(?:to|how\s+to)\s+([^.]+)/gi,
      /understand(?:ing)?\s+([^.]+)/gi,
      /demonstrate\s+([^.]+)/gi,
      /apply\s+([^.]+)/gi,
      /analyze\s+([^.]+)/gi,
      /evaluate\s+([^.]+)/gi,
      /create\s+([^.]+)/gi,
    ]

    let id = 1
    patterns.forEach(pattern => {
      const matches = this.content.matchAll(pattern)
      for (const match of matches) {
        if (match[1] && match[1].length > 10) {
          objectives.push({
            id: `obj_${id++}`,
            description: match[1].trim().slice(0, 200),
            bloomLevel: this.determineBloomLevel(match[1]),
            keywords: this.extractKeywords(match[1]),
          })
        }
      }
    })

    // If no objectives found, generate from content analysis
    if (objectives.length === 0) {
      const sentences = this.content.split(/[.!?]+/)
      const importantSentences = sentences
        .filter(s => s.length > 30 && s.length < 200)
        .slice(0, 5)

      importantSentences.forEach((sentence, i) => {
        objectives.push({
          id: `obj_${i + 1}`,
          description: sentence.trim(),
          bloomLevel: "understand",
          keywords: this.extractKeywords(sentence),
        })
      })
    }

    return objectives.slice(0, 10) // Limit to 10 objectives
  }

  private extractVocabulary(): VocabularyTerm[] {
    const vocabulary: VocabularyTerm[] = []
    const content = this.content

    // Pattern for defined terms
    const definitionPatterns = [
      /([A-Z][a-z]+(?:\s+[A-Z][a-z]+)*)\s*[-:–]\s*([^.]+)/g,
      /["']([^"']+)["']\s+(?:is|are|means?|refers?\s+to)\s+([^.]+)/gi,
      /([A-Za-z]+(?:\s+[A-Za-z]+)?)\s*:\s*([^.]{20,})/g,
    ]

    definitionPatterns.forEach(pattern => {
      const matches = content.matchAll(pattern)
      for (const match of matches) {
        if (match[1] && match[2] && match[1].length < 50) {
          vocabulary.push({
            term: match[1].trim(),
            definition: match[2].trim().slice(0, 200),
            context: this.findContext(match[1]),
          })
        }
      }
    })

    // Extract capitalized multi-word terms as potential vocabulary
    const capitalizedTerms = content.match(/[A-Z][a-z]+(?:\s+[A-Z][a-z]+)+/g) || []
    const uniqueTerms = [...new Set(capitalizedTerms)]

    uniqueTerms.forEach(term => {
      if (!vocabulary.find(v => v.term === term) && term.length > 3) {
        vocabulary.push({
          term,
          definition: `A key concept related to ${this.title}`,
          context: this.findContext(term),
        })
      }
    })

    return vocabulary.slice(0, 20) // Limit to 20 terms
  }

  private suggestQuestionTypes(objectives: LearningObjective[]): string[] {
    const types = new Set<string>()

    objectives.forEach(obj => {
      switch (obj.bloomLevel) {
        case "remember":
          types.add("multiple_choice")
          types.add("true_false")
          break
        case "understand":
          types.add("multiple_choice")
          types.add("short_answer")
          break
        case "apply":
          types.add("scenario")
          types.add("multiple_choice")
          break
        case "analyze":
          types.add("scenario")
          types.add("troubleshooting")
          break
        case "evaluate":
          types.add("troubleshooting")
          types.add("scenario")
          break
        case "create":
          types.add("short_answer")
          types.add("scenario")
          break
      }
    })

    // Always include basic types
    types.add("multiple_choice")

    return Array.from(types)
  }

  private determineDifficulty(): DifficultyLevel {
    const content = this.content.toLowerCase()

    const advancedIndicators = [
      "advanced",
      "complex",
      "sophisticated",
      "expert",
      "master",
      "professional",
    ]
    const beginnerIndicators = [
      "basic",
      "introduction",
      "beginner",
      "fundamental",
      "simple",
      "getting started",
    ]

    const advancedCount = advancedIndicators.filter(i => content.includes(i)).length
    const beginnerCount = beginnerIndicators.filter(i => content.includes(i)).length

    if (advancedCount > beginnerCount + 1) return DifficultyLevel.ADVANCED
    if (advancedCount > beginnerCount) return DifficultyLevel.INTERMEDIATE
    if (beginnerCount > advancedCount + 1) return DifficultyLevel.BEGINNER
    return DifficultyLevel.INTERMEDIATE
  }

  private categorizeTopics(): string[] {
    const categories: string[] = []
    const content = this.content.toLowerCase()

    const topicMap: Record<string, string[]> = {
      Programming: ["code", "function", "variable", "class", "method", "programming"],
      Database: ["database", "sql", "query", "table", "schema", "data"],
      "Web Development": ["html", "css", "javascript", "web", "frontend", "backend"],
      Networking: ["network", "protocol", "tcp", "ip", "server", "client"],
      Security: ["security", "authentication", "encryption", "password", "secure"],
      "Cloud Computing": ["cloud", "aws", "azure", "container", "kubernetes"],
      "Data Science": ["data", "analysis", "machine learning", "ai", "statistics"],
      DevOps: ["devops", "ci/cd", "deployment", "pipeline", "automation"],
    }

    Object.entries(topicMap).forEach(([category, keywords]) => {
      if (keywords.some(kw => content.includes(kw))) {
        categories.push(category)
      }
    })

    if (categories.length === 0) {
      categories.push("General Knowledge")
    }

    return categories
  }

  private recommendGameStyles(
    objectives: LearningObjective[],
    vocabulary: VocabularyTerm[]
  ): GameStyleRecommendation[] {
    const recommendations: GameStyleRecommendation[] = []
    const allText = [
      ...objectives.map(o => o.description.toLowerCase()),
      ...vocabulary.map(v => `${v.term} ${v.definition}`.toLowerCase()),
      this.content.toLowerCase(),
    ].join(" ")

    // Pac-Man for navigation
    if (allText.match(/navigat|path|route|direct|map|location|find|search|explore/)) {
      recommendations.push({
        style: GameStyle.PACMAN,
        confidence: 0.85,
        reason: "Content involves navigation and exploration concepts",
        topicMatch: "Navigation & Exploration",
      })
    }

    // Tetris for procedures
    if (allText.match(/step|procedur|sequence|order|stack|layer|build|assembl|config/)) {
      recommendations.push({
        style: GameStyle.TETRIS,
        confidence: 0.8,
        reason: "Content involves sequential procedures and configuration",
        topicMatch: "Systematic Procedures",
      })
    }

    // Street Fighter for troubleshooting
    if (allText.match(/troubleshoot|debug|fix|error|problem|diagnos|resolv|issue/)) {
      recommendations.push({
        style: GameStyle.STREET_FIGHTER,
        confidence: 0.9,
        reason: "Content focuses on troubleshooting and problem-solving",
        topicMatch: "Troubleshooting",
      })
    }

    // Mario for progressive learning
    if (allText.match(/level|progress|advance|master|skill|learn|develop|grow/)) {
      recommendations.push({
        style: GameStyle.MARIO,
        confidence: 0.75,
        reason: "Content follows progressive skill development",
        topicMatch: "Progressive Learning",
      })
    }

    // Sonic for time-critical
    if (allText.match(/time|speed|fast|quick|urgent|deadline|efficien|perform/)) {
      recommendations.push({
        style: GameStyle.SONIC,
        confidence: 0.85,
        reason: "Content involves time-sensitive operations",
        topicMatch: "Performance & Speed",
      })
    }

    recommendations.sort((a, b) => b.confidence - a.confidence)

    if (recommendations.length === 0) {
      recommendations.push({
        style: GameStyle.NONE,
        confidence: 1,
        reason: "No specific game style strongly recommended",
        topicMatch: "General",
      })
    }

    return recommendations
  }

  private determineBloomLevel(
    text: string
  ): "remember" | "understand" | "apply" | "analyze" | "evaluate" | "create" {
    const lower = text.toLowerCase()

    if (lower.match(/create|design|develop|construct|produce|invent/)) return "create"
    if (lower.match(/evaluate|judge|assess|critique|recommend|justify/)) return "evaluate"
    if (lower.match(/analyze|compare|contrast|examine|differentiate|organize/)) return "analyze"
    if (lower.match(/apply|implement|use|execute|solve|demonstrate/)) return "apply"
    if (lower.match(/understand|explain|describe|summarize|interpret|classify/)) return "understand"
    return "remember"
  }

  private extractKeywords(text: string): string[] {
    const stopWords = new Set([
      "the", "a", "an", "is", "are", "was", "were", "be", "been", "being",
      "have", "has", "had", "do", "does", "did", "will", "would", "could",
      "should", "may", "might", "must", "to", "of", "in", "for", "on", "with",
      "at", "by", "from", "as", "into", "through", "during", "before", "after",
      "above", "below", "between", "under", "again", "further", "then", "once",
      "and", "but", "or", "nor", "so", "yet", "both", "either", "neither",
      "not", "only", "own", "same", "than", "too", "very", "just", "also",
    ])

    const words = text.toLowerCase().match(/\b[a-z]{3,}\b/g) || []
    return [...new Set(words.filter(w => !stopWords.has(w)))].slice(0, 5)
  }

  private findContext(term: string): string {
    const sentences = this.content.split(/[.!?]+/)
    const contextSentence = sentences.find(s =>
      s.toLowerCase().includes(term.toLowerCase())
    )
    return contextSentence?.trim().slice(0, 200) || ""
  }
}

// POST - Analyze lesson plan
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { title, content } = body

    if (!content || content.length < 50) {
      return NextResponse.json(
        { success: false, error: "Lesson plan content is too short" },
        { status: 400 }
      )
    }

    // Create lesson plan record
    const lessonPlan = await prisma.lessonPlan.create({
      data: {
        title: title || "Uploaded Lesson Plan",
        content,
      },
    })

    // Analyze the lesson plan
    const analyzer = new LessonPlanAnalyzer(lessonPlan.title, content)
    const analysis = await analyzer.analyze()

    // Update lesson plan with analysis
    await prisma.lessonPlan.update({
      where: { id: lessonPlan.id },
      data: {
        learningObjectives: analysis.objectives as any,
        keyVocabulary: analysis.vocabulary as any,
        suggestedTypes: analysis.suggestedQuestionTypes,
        suggestedDifficulty: analysis.suggestedDifficulty,
        analyzedAt: new Date(),
      },
    })

    return NextResponse.json({
      success: true,
      data: {
        lessonPlanId: lessonPlan.id,
        analysis,
      },
    })
  } catch (error) {
    console.error("Error analyzing lesson plan:", error)
    return NextResponse.json(
      { success: false, error: "Failed to analyze lesson plan" },
      { status: 500 }
    )
  }
}
