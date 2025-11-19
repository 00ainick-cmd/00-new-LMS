'use client'

import { useState, useRef, useEffect } from 'react'
import {
  Factory,
  Zap,
  Upload,
  Layers,
  Calendar,
  Play,
  Pause,
  RotateCcw,
  Check,
  ChevronRight,
  ChevronLeft,
  Download,
  Eye,
  Edit3,
  Trash2,
  Plus,
  Settings2,
  Volume2,
  VolumeX,
  Sparkles,
  Bot,
  FileText,
  Gamepad2,
  BookOpen,
  ClipboardList,
  GraduationCap,
  Target,
  Clock,
  Users,
  Shuffle,
  Copy,
  AlertCircle,
  CheckCircle2,
  Loader2,
  Package,
  Wrench,
  Plane
} from 'lucide-react'

// Types
interface AgentConfig {
  id: string
  name: string
  icon: React.ElementType
  description: string
  enabled: boolean
  parameters: Record<string, unknown>
}

interface GeneratedContent {
  id: string
  type: string
  title: string
  status: 'pending' | 'generating' | 'complete' | 'error'
  content?: unknown
  timestamp: Date
}

interface BatchItem {
  topic: string
  category: string
  hours: number
  gameStyle: string
  status: 'pending' | 'processing' | 'complete' | 'error'
}

interface ScheduleItem {
  id: string
  title: string
  type: 'module' | 'assessment' | 'lab'
  date: string
  time: string
  cohort: string
}

// Sound effects hook
function useSound() {
  const audioContext = useRef<AudioContext | null>(null)

  const playSound = (type: 'click' | 'success' | 'error' | 'conveyor' | 'complete') => {
    if (!audioContext.current) {
      audioContext.current = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)()
    }

    const ctx = audioContext.current
    const oscillator = ctx.createOscillator()
    const gainNode = ctx.createGain()

    oscillator.connect(gainNode)
    gainNode.connect(ctx.destination)

    switch (type) {
      case 'click':
        oscillator.frequency.setValueAtTime(800, ctx.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.1)
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1)
        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + 0.1)
        break
      case 'success':
        oscillator.frequency.setValueAtTime(523.25, ctx.currentTime)
        oscillator.frequency.setValueAtTime(659.25, ctx.currentTime + 0.1)
        oscillator.frequency.setValueAtTime(783.99, ctx.currentTime + 0.2)
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3)
        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + 0.3)
        break
      case 'complete':
        // Fanfare
        const osc1 = ctx.createOscillator()
        const osc2 = ctx.createOscillator()
        const gain1 = ctx.createGain()
        const gain2 = ctx.createGain()

        osc1.connect(gain1)
        osc2.connect(gain2)
        gain1.connect(ctx.destination)
        gain2.connect(ctx.destination)

        osc1.frequency.setValueAtTime(523.25, ctx.currentTime)
        osc1.frequency.setValueAtTime(659.25, ctx.currentTime + 0.15)
        osc1.frequency.setValueAtTime(783.99, ctx.currentTime + 0.3)
        osc1.frequency.setValueAtTime(1046.5, ctx.currentTime + 0.45)

        osc2.frequency.setValueAtTime(261.63, ctx.currentTime)
        osc2.frequency.setValueAtTime(329.63, ctx.currentTime + 0.15)
        osc2.frequency.setValueAtTime(392, ctx.currentTime + 0.3)
        osc2.frequency.setValueAtTime(523.25, ctx.currentTime + 0.45)

        gain1.gain.setValueAtTime(0.1, ctx.currentTime)
        gain2.gain.setValueAtTime(0.08, ctx.currentTime)
        gain1.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6)
        gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.6)

        osc1.start(ctx.currentTime)
        osc2.start(ctx.currentTime)
        osc1.stop(ctx.currentTime + 0.6)
        osc2.stop(ctx.currentTime + 0.6)
        break
      case 'conveyor':
        oscillator.type = 'sawtooth'
        oscillator.frequency.setValueAtTime(100, ctx.currentTime)
        gainNode.gain.setValueAtTime(0.05, ctx.currentTime)
        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + 0.05)
        break
      case 'error':
        oscillator.frequency.setValueAtTime(200, ctx.currentTime)
        oscillator.frequency.exponentialRampToValueAtTime(100, ctx.currentTime + 0.2)
        gainNode.gain.setValueAtTime(0.1, ctx.currentTime)
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2)
        oscillator.start(ctx.currentTime)
        oscillator.stop(ctx.currentTime + 0.2)
        break
    }
  }

  return { playSound }
}

// Main Component
export default function ContentFactoryPage() {
  const [activeTab, setActiveTab] = useState<'wizard' | 'batch' | 'variations' | 'schedule'>('wizard')
  const [soundEnabled, setSoundEnabled] = useState(true)
  const { playSound } = useSound()

  const handleTabChange = (tab: typeof activeTab) => {
    setActiveTab(tab)
    if (soundEnabled) playSound('click')
  }

  const tabs = [
    { id: 'wizard' as const, label: 'Course Builder', icon: Zap },
    { id: 'batch' as const, label: 'Batch Generator', icon: Upload },
    { id: 'variations' as const, label: 'Variations', icon: Layers },
    { id: 'schedule' as const, label: 'Scheduling', icon: Calendar },
  ]

  return (
    <div className="min-h-screen bg-gray-900 p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-xl">
              <Factory className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Content Factory
              </h1>
              <p className="text-gray-400">Automated course generation powered by AI agents</p>
            </div>
          </div>
          <button
            onClick={() => setSoundEnabled(!soundEnabled)}
            className="p-2 rounded-lg bg-gray-800 border border-gray-700 hover:border-cyan-500/50 transition-colors"
            title={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
          >
            {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 bg-gray-800 p-1 rounded-xl">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition-all flex-1 justify-center
                ${activeTab === tab.id
                  ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700'
                }
              `}
            >
              <tab.icon size={18} />
              <span className="hidden sm:inline">{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'wizard' && <CourseBuilderWizard soundEnabled={soundEnabled} playSound={playSound} />}
      {activeTab === 'batch' && <BatchContentGenerator soundEnabled={soundEnabled} playSound={playSound} />}
      {activeTab === 'variations' && <ContentVariationEngine soundEnabled={soundEnabled} playSound={playSound} />}
      {activeTab === 'schedule' && <IntelligentScheduler soundEnabled={soundEnabled} playSound={playSound} />}
    </div>
  )
}

// Course Builder Wizard Component
function CourseBuilderWizard({ soundEnabled, playSound }: { soundEnabled: boolean; playSound: (type: 'click' | 'success' | 'error' | 'conveyor' | 'complete') => void }) {
  const [step, setStep] = useState(1)
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedContent, setGeneratedContent] = useState<GeneratedContent[]>([])
  const [showCelebration, setShowCelebration] = useState(false)

  // Step 1: Learning Objectives
  const [topic, setTopic] = useState('')
  const [category, setCategory] = useState<'electricity' | 'maintenance' | 'avionics'>('electricity')
  const [experienceLevel, setExperienceLevel] = useState<'beginner' | 'intermediate' | 'advanced'>('beginner')

  // Step 2: Agent Selection
  const [agents, setAgents] = useState<AgentConfig[]>([
    {
      id: 'lesson-planner',
      name: 'Lesson Plan Generator',
      icon: FileText,
      description: 'Creates structured lesson plans with objectives and activities',
      enabled: true,
      parameters: { depth: 'comprehensive', includeActivities: true }
    },
    {
      id: 'neets-generator',
      name: 'NEETS Module Creator',
      icon: BookOpen,
      description: 'Generates Navy Electricity and Electronics Training content',
      enabled: true,
      parameters: { format: 'standard', includeGraphics: true }
    },
    {
      id: 'assessment-builder',
      name: 'Assessment Builder',
      icon: ClipboardList,
      description: 'Creates quizzes, tests, and practical assessments',
      enabled: true,
      parameters: { questionCount: 20, includeExplanations: true }
    },
    {
      id: 'game-designer',
      name: 'Retro Game Designer',
      icon: Gamepad2,
      description: 'Creates arcade-style educational games',
      enabled: false,
      parameters: { style: 'pac-man', difficulty: 'adaptive' }
    },
    {
      id: 'simulation-creator',
      name: 'Simulation Creator',
      icon: Sparkles,
      description: 'Builds interactive lab simulations',
      enabled: false,
      parameters: { complexity: 'medium', safetyWarnings: true }
    },
  ])

  const toggleAgent = (id: string) => {
    setAgents(agents.map(a =>
      a.id === id ? { ...a, enabled: !a.enabled } : a
    ))
    if (soundEnabled) playSound('click')
  }

  const nextStep = () => {
    if (step < 3) {
      setStep(step + 1)
      if (soundEnabled) playSound('success')
    }
  }

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1)
      if (soundEnabled) playSound('click')
    }
  }

  const startGeneration = async () => {
    setIsGenerating(true)
    const enabledAgents = agents.filter(a => a.enabled)

    // Simulate generation process
    for (let i = 0; i < enabledAgents.length; i++) {
      const agent = enabledAgents[i]

      // Add to generated content as generating
      setGeneratedContent(prev => [...prev, {
        id: agent.id,
        type: agent.name,
        title: `${topic} - ${agent.name}`,
        status: 'generating',
        timestamp: new Date()
      }])

      if (soundEnabled) playSound('conveyor')

      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000))

      // Update status to complete
      setGeneratedContent(prev => prev.map(c =>
        c.id === agent.id ? { ...c, status: 'complete', content: { /* simulated content */ } } : c
      ))

      if (soundEnabled) playSound('success')
    }

    setIsGenerating(false)
    setShowCelebration(true)
    if (soundEnabled) playSound('complete')

    // Hide celebration after animation
    setTimeout(() => setShowCelebration(false), 3000)
  }

  const categories = [
    { id: 'electricity', label: 'Electricity', icon: Zap, color: 'from-yellow-500 to-orange-500' },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench, color: 'from-green-500 to-emerald-500' },
    { id: 'avionics', label: 'Avionics', icon: Plane, color: 'from-blue-500 to-cyan-500' },
  ]

  const experienceLevels = [
    { id: 'beginner', label: 'Apprentice', description: 'New to the field' },
    { id: 'intermediate', label: 'Journeyman', description: '1-3 years experience' },
    { id: 'advanced', label: 'Master', description: '3+ years experience' },
  ]

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex items-center flex-1">
            <div className={`
              w-10 h-10 rounded-full flex items-center justify-center font-bold
              ${step >= s
                ? 'bg-gradient-to-r from-cyan-500 to-purple-500 text-white'
                : 'bg-gray-700 text-gray-400'
              }
            `}>
              {step > s ? <Check size={20} /> : s}
            </div>
            <div className={`
              flex-1 h-1 mx-2
              ${s < 3 ? (step > s ? 'bg-gradient-to-r from-cyan-500 to-purple-500' : 'bg-gray-700') : 'hidden'}
            `} />
          </div>
        ))}
      </div>

      {/* Step 1: Learning Objectives */}
      {step === 1 && (
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Target className="text-cyan-400" />
            Define Learning Objectives
          </h2>

          <div className="space-y-6">
            {/* Topic Input */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Course Topic
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Digital Multimeter Operations"
                className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors"
              />
            </div>

            {/* CAET Category */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                CAET Category
              </label>
              <div className="grid grid-cols-3 gap-4">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setCategory(cat.id as typeof category)
                      if (soundEnabled) playSound('click')
                    }}
                    className={`
                      p-4 rounded-lg border-2 transition-all
                      ${category === cat.id
                        ? `border-transparent bg-gradient-to-r ${cat.color} text-white`
                        : 'border-gray-600 hover:border-gray-500'
                      }
                    `}
                  >
                    <cat.icon className="w-6 h-6 mx-auto mb-2" />
                    <span className="text-sm font-medium">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Target Audience
              </label>
              <div className="space-y-2">
                {experienceLevels.map((level) => (
                  <button
                    key={level.id}
                    onClick={() => {
                      setExperienceLevel(level.id as typeof experienceLevel)
                      if (soundEnabled) playSound('click')
                    }}
                    className={`
                      w-full p-4 rounded-lg border-2 text-left transition-all flex justify-between items-center
                      ${experienceLevel === level.id
                        ? 'border-cyan-500 bg-cyan-500/10'
                        : 'border-gray-600 hover:border-gray-500'
                      }
                    `}
                  >
                    <div>
                      <div className="font-medium">{level.label}</div>
                      <div className="text-sm text-gray-400">{level.description}</div>
                    </div>
                    {experienceLevel === level.id && (
                      <CheckCircle2 className="text-cyan-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <button
              onClick={nextStep}
              disabled={!topic}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
            >
              Next Step
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 2: Agent Pipeline Selection */}
      {step === 2 && (
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Bot className="text-cyan-400" />
            Select Agent Pipeline
          </h2>

          <div className="space-y-4">
            {agents.map((agent) => (
              <div
                key={agent.id}
                className={`
                  p-4 rounded-lg border-2 transition-all
                  ${agent.enabled
                    ? 'border-cyan-500 bg-cyan-500/10'
                    : 'border-gray-600 hover:border-gray-500'
                  }
                `}
              >
                <div className="flex items-start gap-4">
                  <button
                    onClick={() => toggleAgent(agent.id)}
                    className={`
                      w-6 h-6 rounded flex items-center justify-center flex-shrink-0 mt-1
                      ${agent.enabled
                        ? 'bg-cyan-500 text-white'
                        : 'bg-gray-700 border border-gray-600'
                      }
                    `}
                  >
                    {agent.enabled && <Check size={14} />}
                  </button>

                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <agent.icon className={agent.enabled ? 'text-cyan-400' : 'text-gray-500'} size={18} />
                      <span className="font-medium">{agent.name}</span>
                    </div>
                    <p className="text-sm text-gray-400">{agent.description}</p>

                    {agent.enabled && (
                      <div className="mt-3 pt-3 border-t border-gray-700">
                        <button className="text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
                          <Settings2 size={14} />
                          Configure Parameters
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex justify-between">
            <button
              onClick={prevStep}
              className="flex items-center gap-2 px-6 py-3 bg-gray-700 rounded-lg font-medium hover:bg-gray-600 transition-colors"
            >
              <ChevronLeft size={18} />
              Previous
            </button>
            <button
              onClick={nextStep}
              disabled={!agents.some(a => a.enabled)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
            >
              Next Step
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {/* Step 3: Generation & Review */}
      {step === 3 && (
        <div className="space-y-6">
          {/* Factory Floor Visualization */}
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 relative overflow-hidden">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <Factory className="text-cyan-400" />
              Factory Floor
            </h2>

            {/* Conveyor Belt Animation */}
            <div className="relative">
              {/* Belt Track */}
              <div className="h-24 bg-gray-900 rounded-lg border border-gray-700 relative overflow-hidden">
                {/* Moving Belt Pattern */}
                <div className={`absolute inset-0 ${isGenerating ? 'animate-conveyor' : ''}`}>
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute h-full w-2 bg-gray-800"
                      style={{ left: `${i * 5}%` }}
                    />
                  ))}
                </div>

                {/* Agent Stations */}
                <div className="absolute inset-0 flex items-center justify-around px-8">
                  {agents.filter(a => a.enabled).map((agent, i) => {
                    const contentItem = generatedContent.find(c => c.id === agent.id)
                    const isActive = contentItem?.status === 'generating'
                    const isComplete = contentItem?.status === 'complete'

                    return (
                      <div key={agent.id} className="relative">
                        <div className={`
                          w-12 h-12 rounded-lg flex items-center justify-center
                          ${isActive
                            ? 'bg-cyan-500 animate-pulse'
                            : isComplete
                              ? 'bg-green-500'
                              : 'bg-gray-700'
                          }
                        `}>
                          {isActive ? (
                            <Loader2 className="animate-spin text-white" size={20} />
                          ) : isComplete ? (
                            <Check className="text-white" size={20} />
                          ) : (
                            <agent.icon className="text-gray-400" size={20} />
                          )}
                        </div>
                        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap">
                          <span className="text-xs text-gray-400">{agent.name.split(' ')[0]}</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>

            {/* Generation Status */}
            {generatedContent.length > 0 && (
              <div className="mt-8 space-y-3">
                <h3 className="font-medium text-gray-300">Generated Content</h3>
                {generatedContent.map((content) => (
                  <div
                    key={content.id}
                    className="flex items-center justify-between p-3 bg-gray-900 rounded-lg"
                  >
                    <div className="flex items-center gap-3">
                      {content.status === 'generating' ? (
                        <Loader2 className="animate-spin text-cyan-400" size={18} />
                      ) : content.status === 'complete' ? (
                        <CheckCircle2 className="text-green-400" size={18} />
                      ) : (
                        <AlertCircle className="text-red-400" size={18} />
                      )}
                      <span>{content.title}</span>
                    </div>
                    {content.status === 'complete' && (
                      <div className="flex items-center gap-2">
                        <button className="p-2 hover:bg-gray-800 rounded transition-colors" title="Preview">
                          <Eye size={16} className="text-gray-400 hover:text-cyan-400" />
                        </button>
                        <button className="p-2 hover:bg-gray-800 rounded transition-colors" title="Edit">
                          <Edit3 size={16} className="text-gray-400 hover:text-cyan-400" />
                        </button>
                        <button className="p-2 hover:bg-gray-800 rounded transition-colors" title="Download">
                          <Download size={16} className="text-gray-400 hover:text-cyan-400" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Controls */}
            <div className="mt-6 flex justify-between">
              <button
                onClick={prevStep}
                className="flex items-center gap-2 px-6 py-3 bg-gray-700 rounded-lg font-medium hover:bg-gray-600 transition-colors"
              >
                <ChevronLeft size={18} />
                Previous
              </button>
              <div className="flex gap-3">
                {generatedContent.length > 0 && !isGenerating && (
                  <button
                    onClick={() => {
                      setGeneratedContent([])
                      if (soundEnabled) playSound('click')
                    }}
                    className="flex items-center gap-2 px-6 py-3 bg-gray-700 rounded-lg font-medium hover:bg-gray-600 transition-colors"
                  >
                    <RotateCcw size={18} />
                    Reset
                  </button>
                )}
                <button
                  onClick={startGeneration}
                  disabled={isGenerating}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
                >
                  {isGenerating ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      Generating...
                    </>
                  ) : generatedContent.length > 0 ? (
                    <>
                      <Check size={18} />
                      Publish Course
                    </>
                  ) : (
                    <>
                      <Play size={18} />
                      Start Generation
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Celebration Overlay */}
          {showCelebration && (
            <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
              <div className="text-center animate-bounce">
                <div className="text-6xl mb-4">🎉</div>
                <div className="text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  PRODUCTION COMPLETE!
                </div>
              </div>
              {/* Confetti effect */}
              <div className="absolute inset-0 overflow-hidden">
                {[...Array(50)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute w-3 h-3 animate-confetti"
                    style={{
                      left: `${Math.random() * 100}%`,
                      animationDelay: `${Math.random() * 0.5}s`,
                      backgroundColor: ['#06b6d4', '#8b5cf6', '#f59e0b', '#10b981', '#ec4899'][Math.floor(Math.random() * 5)]
                    }}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  )
}

// Batch Content Generator Component
function BatchContentGenerator({ soundEnabled, playSound }: { soundEnabled: boolean; playSound: (type: 'click' | 'success' | 'error' | 'conveyor' | 'complete') => void }) {
  const [batchItems, setBatchItems] = useState<BatchItem[]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [progress, setProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const text = e.target?.result as string
      const lines = text.split('\n').filter(line => line.trim())

      // Skip header row
      const items: BatchItem[] = lines.slice(1).map(line => {
        const [topic, category, hours, gameStyle] = line.split(',').map(s => s.trim().replace(/"/g, ''))
        return {
          topic,
          category,
          hours: parseInt(hours) || 2,
          gameStyle,
          status: 'pending' as const
        }
      })

      setBatchItems(items)
      if (soundEnabled) playSound('success')
    }
    reader.readAsText(file)
  }

  const startBatchProcessing = async () => {
    setIsProcessing(true)
    setProgress(0)

    for (let i = 0; i < batchItems.length; i++) {
      // Update current item status
      setBatchItems(prev => prev.map((item, idx) =>
        idx === i ? { ...item, status: 'processing' } : item
      ))

      if (soundEnabled) playSound('conveyor')

      // Simulate processing
      await new Promise(resolve => setTimeout(resolve, 2000 + Math.random() * 1000))

      // Mark as complete
      setBatchItems(prev => prev.map((item, idx) =>
        idx === i ? { ...item, status: 'complete' } : item
      ))

      setProgress(((i + 1) / batchItems.length) * 100)
      if (soundEnabled) playSound('success')
    }

    setIsProcessing(false)
    if (soundEnabled) playSound('complete')
  }

  const exampleCSV = `Topic, Category, Hours, Game Style
"Ohm's Law", "Electricity", 2, "Pac-Man"
"Soldering Techniques", "Maintenance", 3, "Street Fighter"
"Transponder Systems", "Avionics", 4, "Sonic"
"Circuit Analysis", "Electricity", 3, "Tetris"
"Safety Procedures", "Maintenance", 2, "Space Invaders"`

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Upload className="text-cyan-400" />
          Batch Upload
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {/* File Upload */}
          <div>
            <div
              onClick={() => fileInputRef.current?.click()}
              className="border-2 border-dashed border-gray-600 rounded-xl p-8 text-center cursor-pointer hover:border-cyan-500 transition-colors"
            >
              <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="font-medium mb-2">Drop CSV file here</p>
              <p className="text-sm text-gray-400">or click to browse</p>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
            />
          </div>

          {/* Example Format */}
          <div>
            <h3 className="font-medium mb-3">Example CSV Format:</h3>
            <pre className="bg-gray-900 p-4 rounded-lg text-sm overflow-x-auto">
              {exampleCSV}
            </pre>
            <button
              onClick={() => {
                navigator.clipboard.writeText(exampleCSV)
                if (soundEnabled) playSound('click')
              }}
              className="mt-3 text-sm text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
            >
              <Copy size={14} />
              Copy to clipboard
            </button>
          </div>
        </div>
      </div>

      {/* Batch Items */}
      {batchItems.length > 0 && (
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Package className="text-cyan-400" />
              Batch Queue ({batchItems.length} items)
            </h2>
            {!isProcessing && (
              <button
                onClick={startBatchProcessing}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
              >
                <Play size={16} />
                Start Batch
              </button>
            )}
          </div>

          {/* Progress Bar */}
          {isProcessing && (
            <div className="mb-6">
              <div className="flex justify-between text-sm mb-2">
                <span>Processing...</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Items Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-700">
                  <th className="text-left py-3 px-4">Topic</th>
                  <th className="text-left py-3 px-4">Category</th>
                  <th className="text-left py-3 px-4">Hours</th>
                  <th className="text-left py-3 px-4">Game Style</th>
                  <th className="text-left py-3 px-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {batchItems.map((item, idx) => (
                  <tr key={idx} className="border-b border-gray-700/50">
                    <td className="py-3 px-4">{item.topic}</td>
                    <td className="py-3 px-4">
                      <span className={`
                        px-2 py-1 rounded text-xs font-medium
                        ${item.category === 'Electricity' ? 'bg-yellow-500/20 text-yellow-400' :
                          item.category === 'Maintenance' ? 'bg-green-500/20 text-green-400' :
                          'bg-blue-500/20 text-blue-400'
                        }
                      `}>
                        {item.category}
                      </span>
                    </td>
                    <td className="py-3 px-4">{item.hours}h</td>
                    <td className="py-3 px-4">{item.gameStyle}</td>
                    <td className="py-3 px-4">
                      {item.status === 'pending' && (
                        <span className="flex items-center gap-1 text-gray-400">
                          <Clock size={14} />
                          Pending
                        </span>
                      )}
                      {item.status === 'processing' && (
                        <span className="flex items-center gap-1 text-cyan-400">
                          <Loader2 size={14} className="animate-spin" />
                          Processing
                        </span>
                      )}
                      {item.status === 'complete' && (
                        <span className="flex items-center gap-1 text-green-400">
                          <CheckCircle2 size={14} />
                          Complete
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}

// Content Variation Engine Component
function ContentVariationEngine({ soundEnabled, playSound }: { soundEnabled: boolean; playSound: (type: 'click' | 'success' | 'error' | 'conveyor' | 'complete') => void }) {
  const [selectedModule, setSelectedModule] = useState('')
  const [variations, setVariations] = useState({
    difficultyLevels: true,
    assessmentVersions: 3,
    learningApproaches: ['visual', 'hands-on', 'reading'],
    simulationScenarios: 2
  })
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedVariations, setGeneratedVariations] = useState<string[]>([])

  const modules = [
    'Introduction to DC Circuits',
    'Ohm\'s Law Applications',
    'Series and Parallel Circuits',
    'Digital Multimeter Operations',
    'Soldering Fundamentals'
  ]

  const learningApproaches = [
    { id: 'visual', label: 'Visual Learning', icon: Eye },
    { id: 'hands-on', label: 'Hands-On Practice', icon: Wrench },
    { id: 'reading', label: 'Reading/Theory', icon: BookOpen },
    { id: 'game', label: 'Gamified', icon: Gamepad2 },
    { id: 'collaborative', label: 'Collaborative', icon: Users },
  ]

  const generateVariations = async () => {
    setIsGenerating(true)
    setGeneratedVariations([])

    const variationsList = []

    // Difficulty levels
    if (variations.difficultyLevels) {
      variationsList.push('Apprentice Level Content')
      variationsList.push('Journeyman Level Content')
      variationsList.push('Master Level Content')
    }

    // Assessment versions
    for (let i = 1; i <= variations.assessmentVersions; i++) {
      variationsList.push(`Assessment Version ${String.fromCharCode(64 + i)}`)
    }

    // Learning approaches
    variations.learningApproaches.forEach(approach => {
      variationsList.push(`${approach.charAt(0).toUpperCase() + approach.slice(1)} Approach Content`)
    })

    // Simulation scenarios
    for (let i = 1; i <= variations.simulationScenarios; i++) {
      variationsList.push(`Simulation Scenario ${i}`)
    }

    // Animate generation
    for (const variation of variationsList) {
      await new Promise(resolve => setTimeout(resolve, 500))
      setGeneratedVariations(prev => [...prev, variation])
      if (soundEnabled) playSound('conveyor')
    }

    setIsGenerating(false)
    if (soundEnabled) playSound('complete')
  }

  return (
    <div className="space-y-6">
      {/* Configuration */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Layers className="text-cyan-400" />
          Variation Configuration
        </h2>

        <div className="space-y-6">
          {/* Module Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Select Module
            </label>
            <select
              value={selectedModule}
              onChange={(e) => {
                setSelectedModule(e.target.value)
                if (soundEnabled) playSound('click')
              }}
              className="w-full px-4 py-3 bg-gray-900 border border-gray-600 rounded-lg focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
            >
              <option value="">Choose a module...</option>
              {modules.map(m => (
                <option key={m} value={m}>{m}</option>
              ))}
            </select>
          </div>

          {/* Difficulty Levels */}
          <div>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={variations.difficultyLevels}
                onChange={(e) => {
                  setVariations({ ...variations, difficultyLevels: e.target.checked })
                  if (soundEnabled) playSound('click')
                }}
                className="w-5 h-5 rounded border-gray-600 text-cyan-500 focus:ring-cyan-500"
              />
              <div>
                <span className="font-medium">Generate 3 Difficulty Levels</span>
                <p className="text-sm text-gray-400">Apprentice / Journeyman / Master</p>
              </div>
            </label>
          </div>

          {/* Assessment Versions */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Assessment Versions (prevents cheating)
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="1"
                max="5"
                value={variations.assessmentVersions}
                onChange={(e) => {
                  setVariations({ ...variations, assessmentVersions: parseInt(e.target.value) })
                  if (soundEnabled) playSound('click')
                }}
                className="flex-1"
              />
              <span className="w-8 text-center font-mono">{variations.assessmentVersions}</span>
            </div>
          </div>

          {/* Learning Approaches */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-3">
              Learning Approaches
            </label>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {learningApproaches.map((approach) => (
                <button
                  key={approach.id}
                  onClick={() => {
                    const approaches = variations.learningApproaches.includes(approach.id)
                      ? variations.learningApproaches.filter(a => a !== approach.id)
                      : [...variations.learningApproaches, approach.id]
                    setVariations({ ...variations, learningApproaches: approaches })
                    if (soundEnabled) playSound('click')
                  }}
                  className={`
                    p-3 rounded-lg border-2 transition-all text-center
                    ${variations.learningApproaches.includes(approach.id)
                      ? 'border-cyan-500 bg-cyan-500/10'
                      : 'border-gray-600 hover:border-gray-500'
                    }
                  `}
                >
                  <approach.icon className="w-5 h-5 mx-auto mb-1" />
                  <span className="text-xs">{approach.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Simulation Scenarios */}
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Simulation Scenarios
            </label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="5"
                value={variations.simulationScenarios}
                onChange={(e) => {
                  setVariations({ ...variations, simulationScenarios: parseInt(e.target.value) })
                  if (soundEnabled) playSound('click')
                }}
                className="flex-1"
              />
              <span className="w-8 text-center font-mono">{variations.simulationScenarios}</span>
            </div>
          </div>
        </div>

        <div className="mt-6">
          <button
            onClick={generateVariations}
            disabled={!selectedModule || isGenerating}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
          >
            {isGenerating ? (
              <>
                <Loader2 className="animate-spin" size={18} />
                Generating Variations...
              </>
            ) : (
              <>
                <Shuffle size={18} />
                Generate All Variations
              </>
            )}
          </button>
        </div>
      </div>

      {/* Generated Variations */}
      {generatedVariations.length > 0 && (
        <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
          <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
            <CheckCircle2 className="text-green-400" />
            Generated Variations ({generatedVariations.length})
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
            {generatedVariations.map((variation, idx) => (
              <div
                key={idx}
                className="p-4 bg-gray-900 rounded-lg border border-gray-700 flex items-center justify-between"
              >
                <span className="text-sm">{variation}</span>
                <div className="flex gap-1">
                  <button className="p-1 hover:text-cyan-400 transition-colors" title="Preview">
                    <Eye size={14} />
                  </button>
                  <button className="p-1 hover:text-cyan-400 transition-colors" title="Download">
                    <Download size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// Intelligent Scheduler Component
function IntelligentScheduler({ soundEnabled, playSound }: { soundEnabled: boolean; playSound: (type: 'click' | 'success' | 'error' | 'conveyor' | 'complete') => void }) {
  const [scheduleItems, setScheduleItems] = useState<ScheduleItem[]>([
    { id: '1', title: 'DC Circuit Fundamentals', type: 'module', date: '2024-01-15', time: '09:00', cohort: 'Cohort A' },
    { id: '2', title: 'Lab: Multimeter Practice', type: 'lab', date: '2024-01-15', time: '14:00', cohort: 'Cohort A' },
    { id: '3', title: 'AC Circuit Basics', type: 'module', date: '2024-01-16', time: '09:00', cohort: 'Cohort A' },
    { id: '4', title: 'Module 1 Assessment', type: 'assessment', date: '2024-01-17', time: '10:00', cohort: 'Cohort A' },
  ])
  const [selectedCohort, setSelectedCohort] = useState('Cohort A')
  const [isOptimizing, setIsOptimizing] = useState(false)

  const cohorts = ['Cohort A', 'Cohort B', 'Cohort C']

  const optimizeSchedule = async () => {
    setIsOptimizing(true)
    if (soundEnabled) playSound('conveyor')

    // Simulate AI optimization
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Shuffle and optimize (simulated)
    setScheduleItems(prev => [...prev].sort(() => Math.random() - 0.5))

    setIsOptimizing(false)
    if (soundEnabled) playSound('complete')
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'module': return 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30'
      case 'assessment': return 'bg-purple-500/20 text-purple-400 border-purple-500/30'
      case 'lab': return 'bg-green-500/20 text-green-400 border-green-500/30'
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30'
    }
  }

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Calendar className="text-cyan-400" />
          Intelligent Content Scheduling
        </h2>

        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex-1 min-w-48">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Select Cohort
            </label>
            <select
              value={selectedCohort}
              onChange={(e) => {
                setSelectedCohort(e.target.value)
                if (soundEnabled) playSound('click')
              }}
              className="w-full px-4 py-2 bg-gray-900 border border-gray-600 rounded-lg focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
            >
              {cohorts.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <button
              onClick={optimizeSchedule}
              disabled={isOptimizing}
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-medium disabled:opacity-50 hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
            >
              {isOptimizing ? (
                <>
                  <Loader2 className="animate-spin" size={16} />
                  Optimizing...
                </>
              ) : (
                <>
                  <Sparkles size={16} />
                  AI Optimize
                </>
              )}
            </button>

            <button
              onClick={() => {
                if (soundEnabled) playSound('click')
              }}
              className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg font-medium hover:bg-gray-600 transition-colors"
            >
              <Plus size={16} />
              Add Item
            </button>
          </div>
        </div>
      </div>

      {/* Schedule Grid */}
      <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
        <h3 className="font-bold mb-4">Schedule for {selectedCohort}</h3>

        <div className="space-y-3">
          {scheduleItems.map((item) => (
            <div
              key={item.id}
              className={`
                p-4 rounded-lg border flex items-center justify-between
                ${getTypeColor(item.type)}
              `}
            >
              <div className="flex items-center gap-4">
                <div className="text-center min-w-20">
                  <div className="text-sm font-medium">{item.date}</div>
                  <div className="text-xs opacity-70">{item.time}</div>
                </div>
                <div>
                  <div className="font-medium">{item.title}</div>
                  <div className="text-xs capitalize opacity-70">{item.type}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button className="p-2 hover:bg-black/20 rounded transition-colors" title="Edit">
                  <Edit3 size={14} />
                </button>
                <button className="p-2 hover:bg-black/20 rounded transition-colors" title="Delete">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Export Options */}
        <div className="mt-6 pt-6 border-t border-gray-700 flex gap-3">
          <button
            onClick={() => {
              if (soundEnabled) playSound('click')
            }}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg text-sm hover:bg-gray-600 transition-colors"
          >
            <Download size={14} />
            Export Calendar
          </button>
          <button
            onClick={() => {
              if (soundEnabled) playSound('click')
            }}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg text-sm hover:bg-gray-600 transition-colors"
          >
            <GraduationCap size={14} />
            Generate Instructor Guide
          </button>
        </div>
      </div>
    </div>
  )
}
