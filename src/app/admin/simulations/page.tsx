"use client";

import { useState } from "react";

// Types
interface FaultScenario {
  id: string;
  name: string;
  description: string;
  severity: "low" | "medium" | "high" | "critical";
}

interface SimulationRequest {
  system: string;
  faultScenarios: FaultScenario[];
  difficultyLevel: "beginner" | "intermediate" | "advanced" | "expert";
  visualStyle: "realistic" | "retro" | "schematic" | "minimalist";
  learningObjectives: string[];
  aircraftType: string;
  customInstructions: string;
}

interface GeneratedSimulation {
  id: string;
  title: string;
  htmlCode: string;
  jsCode: string;
  cssCode: string;
  scoringMechanism: object;
  helpDocumentation: string;
}

interface TestResult {
  name: string;
  status: "pass" | "fail" | "warning";
  message: string;
}

interface Variation {
  id: string;
  type: string;
  title: string;
  description: string;
  status: "pending" | "generating" | "ready";
}

// Predefined systems and faults
const AVIATION_SYSTEMS = [
  "Pitot-Static System",
  "Vacuum System",
  "Electrical System",
  "Fuel System",
  "Hydraulic System",
  "Flight Control System",
  "Navigation System",
  "Communication System",
  "Engine Instruments",
  "Landing Gear System",
];

const COMMON_FAULTS: Record<string, FaultScenario[]> = {
  "Pitot-Static System": [
    { id: "blocked-pitot", name: "Blocked Pitot Tube", description: "Ice or debris blocking pitot tube", severity: "high" },
    { id: "blocked-static", name: "Blocked Static Port", description: "Static port blockage", severity: "high" },
    { id: "leak-static", name: "Static System Leak", description: "Leak in static pressure system", severity: "medium" },
    { id: "alternate-static", name: "Alternate Static Source", description: "Using alternate static source", severity: "low" },
  ],
  "Vacuum System": [
    { id: "vacuum-pump-fail", name: "Vacuum Pump Failure", description: "Complete vacuum pump failure", severity: "critical" },
    { id: "low-vacuum", name: "Low Vacuum Pressure", description: "Below normal vacuum pressure", severity: "medium" },
    { id: "gyro-tumble", name: "Gyro Tumble", description: "Attitude indicator tumbled", severity: "high" },
  ],
  "Electrical System": [
    { id: "alternator-fail", name: "Alternator Failure", description: "Alternator not charging", severity: "high" },
    { id: "battery-discharge", name: "Battery Discharge", description: "Battery draining rapidly", severity: "medium" },
    { id: "bus-fault", name: "Bus Fault", description: "Electrical bus failure", severity: "critical" },
  ],
};

export default function SimulationFactoryPage() {
  // State management
  const [activeTab, setActiveTab] = useState<"request" | "generate" | "preview" | "deploy" | "variations">("request");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [generationStep, setGenerationStep] = useState("");

  // Form state
  const [request, setRequest] = useState<SimulationRequest>({
    system: "",
    faultScenarios: [],
    difficultyLevel: "intermediate",
    visualStyle: "realistic",
    learningObjectives: [],
    aircraftType: "Cessna 172",
    customInstructions: "",
  });

  // Generated simulation state
  const [generatedSim, setGeneratedSim] = useState<GeneratedSimulation | null>(null);

  // Testing state
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentStatus, setDeploymentStatus] = useState<string>("");

  // Variations state
  const [variations, setVariations] = useState<Variation[]>([]);

  // New learning objective input
  const [newObjective, setNewObjective] = useState("");

  // Handle system selection
  const handleSystemChange = (system: string) => {
    setRequest({
      ...request,
      system,
      faultScenarios: [],
    });
  };

  // Toggle fault scenario
  const toggleFault = (fault: FaultScenario) => {
    const exists = request.faultScenarios.find((f) => f.id === fault.id);
    if (exists) {
      setRequest({
        ...request,
        faultScenarios: request.faultScenarios.filter((f) => f.id !== fault.id),
      });
    } else {
      setRequest({
        ...request,
        faultScenarios: [...request.faultScenarios, fault],
      });
    }
  };

  // Add learning objective
  const addObjective = () => {
    if (newObjective.trim()) {
      setRequest({
        ...request,
        learningObjectives: [...request.learningObjectives, newObjective.trim()],
      });
      setNewObjective("");
    }
  };

  // Remove learning objective
  const removeObjective = (index: number) => {
    setRequest({
      ...request,
      learningObjectives: request.learningObjectives.filter((_, i) => i !== index),
    });
  };

  // Generate simulation
  const generateSimulation = async () => {
    setIsGenerating(true);
    setGenerationProgress(0);
    setActiveTab("generate");

    const steps = [
      "Analyzing system requirements...",
      "Designing component architecture...",
      "Generating HTML structure...",
      "Creating JavaScript interactions...",
      "Styling with CSS...",
      "Implementing fault injection...",
      "Building scoring mechanism...",
      "Generating help documentation...",
      "Optimizing code...",
      "Finalizing simulation...",
    ];

    for (let i = 0; i < steps.length; i++) {
      setGenerationStep(steps[i]);
      setGenerationProgress((i + 1) * 10);
      await new Promise((resolve) => setTimeout(resolve, 800));
    }

    // Simulated generated code
    const generated: GeneratedSimulation = {
      id: `sim-${Date.now()}`,
      title: `${request.system} Simulation`,
      htmlCode: generateSampleHTML(request),
      jsCode: generateSampleJS(request),
      cssCode: generateSampleCSS(request),
      scoringMechanism: {
        maxScore: 100,
        faultIdentification: 40,
        correctProcedure: 40,
        timeBonus: 20,
      },
      helpDocumentation: generateHelpDocs(request),
    };

    setGeneratedSim(generated);
    setIsGenerating(false);
    setActiveTab("preview");
  };

  // Run tests
  const runTests = async () => {
    setTestResults([]);
    const tests: TestResult[] = [
      { name: "Component Rendering", status: "pass", message: "All components render correctly" },
      { name: "Fault Injection", status: "pass", message: "All fault scenarios trigger properly" },
      { name: "Scoring Accuracy", status: "pass", message: "Scoring calculates correctly" },
      { name: "Mobile Compatibility", status: "warning", message: "Minor layout issues on small screens" },
      { name: "Learning Objectives", status: "pass", message: "All objectives are testable" },
      { name: "Performance", status: "pass", message: "Renders within 60fps target" },
    ];

    for (const test of tests) {
      await new Promise((resolve) => setTimeout(resolve, 500));
      setTestResults((prev) => [...prev, test]);
    }
  };

  // Deploy simulation
  const deploySimulation = async () => {
    setIsDeploying(true);
    const deploySteps = [
      "Minifying code...",
      "Optimizing assets...",
      "Uploading to CDN...",
      "Generating thumbnail...",
      "Creating metadata...",
      "Adding to library...",
      "Linking to modules...",
      "Deployment complete!",
    ];

    for (const step of deploySteps) {
      setDeploymentStatus(step);
      await new Promise((resolve) => setTimeout(resolve, 600));
    }

    setIsDeploying(false);
  };

  // Generate variations
  const generateVariations = async () => {
    const variationTypes: Variation[] = [
      { id: "var-1", type: "aircraft", title: "Boeing 737 Version", description: "Adapted for commercial aircraft systems", status: "pending" },
      { id: "var-2", type: "aircraft", title: "Airbus A320 Version", description: "Airbus-specific system differences", status: "pending" },
      { id: "var-3", type: "difficulty", title: "Expert Challenge Mode", description: "Multiple simultaneous faults", status: "pending" },
      { id: "var-4", type: "time", title: "Speed Run Challenge", description: "60-second time limit", status: "pending" },
      { id: "var-5", type: "multiplayer", title: "Crew Coordination", description: "2-player cooperative mode", status: "pending" },
    ];

    setVariations(variationTypes);

    for (let i = 0; i < variationTypes.length; i++) {
      setVariations((prev) =>
        prev.map((v, idx) =>
          idx === i ? { ...v, status: "generating" } : v
        )
      );
      await new Promise((resolve) => setTimeout(resolve, 1000));
      setVariations((prev) =>
        prev.map((v, idx) =>
          idx === i ? { ...v, status: "ready" } : v
        )
      );
    }
  };

  return (
    <div className="space-y-4">
      {/* Header with circuit board pattern */}
      <div className="border-2 border-cyan-400 bg-black relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <pattern id="circuit" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M 10 0 L 10 10 M 0 10 L 20 10 M 10 10 L 10 20" stroke="currentColor" fill="none" strokeWidth="0.5" />
              <circle cx="10" cy="10" r="2" fill="currentColor" />
            </pattern>
            <rect width="100" height="100" fill="url(#circuit)" />
          </svg>
        </div>
        <div className="relative p-6">
          <div className="flex items-center gap-4">
            <div className="text-4xl tracking-widest font-bold">
              <span className="text-cyan-400">[</span>
              <span className="text-green-400">SIM</span>
              <span className="text-cyan-400">]</span>
            </div>
            <div>
              <h1 className="text-2xl tracking-widest text-cyan-400">SIMULATION FACTORY</h1>
              <p className="text-green-500/70 text-sm">Technical Simulation Designer Agent v2.0</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="flex border border-green-500/50">
        {[
          { id: "request", label: "REQUEST", icon: "[1]" },
          { id: "generate", label: "GENERATE", icon: "[2]" },
          { id: "preview", label: "PREVIEW", icon: "[3]" },
          { id: "deploy", label: "DEPLOY", icon: "[4]" },
          { id: "variations", label: "VARIATIONS", icon: "[5]" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex-1 py-3 px-4 border-r border-green-500/50 last:border-r-0 transition-all ${
              activeTab === tab.id
                ? "bg-cyan-400/20 text-cyan-400 border-b-2 border-b-cyan-400"
                : "hover:bg-green-500/10"
            }`}
          >
            <span className="text-xs">{tab.icon}</span>
            <span className="ml-2">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="border border-green-500/50 min-h-[600px]">
        {/* REQUEST TAB */}
        {activeTab === "request" && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Left column - System and Faults */}
              <div className="space-y-6">
                {/* System selection */}
                <div className="border border-green-500/30 p-4">
                  <label className="block text-cyan-400 mb-3">
                    <span className="text-xs">[SYS]</span> SYSTEM TO SIMULATE
                  </label>
                  <select
                    value={request.system}
                    onChange={(e) => handleSystemChange(e.target.value)}
                    className="w-full bg-black border border-green-500/50 p-2 text-green-500 focus:border-cyan-400 outline-none"
                  >
                    <option value="">-- SELECT SYSTEM --</option>
                    {AVIATION_SYSTEMS.map((sys) => (
                      <option key={sys} value={sys}>
                        {sys}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Fault scenarios */}
                <div className="border border-green-500/30 p-4">
                  <label className="block text-cyan-400 mb-3">
                    <span className="text-xs">[FLT]</span> FAULT SCENARIOS
                  </label>
                  {request.system && COMMON_FAULTS[request.system] ? (
                    <div className="space-y-2">
                      {COMMON_FAULTS[request.system].map((fault) => (
                        <div
                          key={fault.id}
                          onClick={() => toggleFault(fault)}
                          className={`p-3 border cursor-pointer transition-all ${
                            request.faultScenarios.find((f) => f.id === fault.id)
                              ? "border-cyan-400 bg-cyan-400/10"
                              : "border-green-500/30 hover:border-green-500"
                          }`}
                        >
                          <div className="flex justify-between items-start">
                            <div>
                              <div className="text-sm">{fault.name}</div>
                              <div className="text-xs text-green-500/70">{fault.description}</div>
                            </div>
                            <span
                              className={`text-xs px-2 py-1 ${
                                fault.severity === "critical"
                                  ? "bg-red-500/20 text-red-400"
                                  : fault.severity === "high"
                                  ? "bg-orange-500/20 text-orange-400"
                                  : fault.severity === "medium"
                                  ? "bg-yellow-500/20 text-yellow-400"
                                  : "bg-green-500/20 text-green-400"
                              }`}
                            >
                              {fault.severity.toUpperCase()}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-green-500/50 text-sm">
                      Select a system to view available faults
                    </div>
                  )}
                </div>
              </div>

              {/* Right column - Settings and Objectives */}
              <div className="space-y-6">
                {/* Difficulty and Style */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-green-500/30 p-4">
                    <label className="block text-cyan-400 mb-3">
                      <span className="text-xs">[DIF]</span> DIFFICULTY
                    </label>
                    <select
                      value={request.difficultyLevel}
                      onChange={(e) =>
                        setRequest({ ...request, difficultyLevel: e.target.value as SimulationRequest["difficultyLevel"] })
                      }
                      className="w-full bg-black border border-green-500/50 p-2 text-green-500 focus:border-cyan-400 outline-none"
                    >
                      <option value="beginner">BEGINNER</option>
                      <option value="intermediate">INTERMEDIATE</option>
                      <option value="advanced">ADVANCED</option>
                      <option value="expert">EXPERT</option>
                    </select>
                  </div>

                  <div className="border border-green-500/30 p-4">
                    <label className="block text-cyan-400 mb-3">
                      <span className="text-xs">[STY]</span> VISUAL STYLE
                    </label>
                    <select
                      value={request.visualStyle}
                      onChange={(e) =>
                        setRequest({ ...request, visualStyle: e.target.value as SimulationRequest["visualStyle"] })
                      }
                      className="w-full bg-black border border-green-500/50 p-2 text-green-500 focus:border-cyan-400 outline-none"
                    >
                      <option value="realistic">REALISTIC</option>
                      <option value="retro">RETRO</option>
                      <option value="schematic">SCHEMATIC</option>
                      <option value="minimalist">MINIMALIST</option>
                    </select>
                  </div>
                </div>

                {/* Aircraft type */}
                <div className="border border-green-500/30 p-4">
                  <label className="block text-cyan-400 mb-3">
                    <span className="text-xs">[ACF]</span> AIRCRAFT TYPE
                  </label>
                  <input
                    type="text"
                    value={request.aircraftType}
                    onChange={(e) => setRequest({ ...request, aircraftType: e.target.value })}
                    className="w-full bg-black border border-green-500/50 p-2 text-green-500 focus:border-cyan-400 outline-none"
                    placeholder="e.g., Cessna 172, Boeing 737"
                  />
                </div>

                {/* Learning objectives */}
                <div className="border border-green-500/30 p-4">
                  <label className="block text-cyan-400 mb-3">
                    <span className="text-xs">[OBJ]</span> LEARNING OBJECTIVES
                  </label>
                  <div className="flex gap-2 mb-3">
                    <input
                      type="text"
                      value={newObjective}
                      onChange={(e) => setNewObjective(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && addObjective()}
                      className="flex-1 bg-black border border-green-500/50 p-2 text-green-500 focus:border-cyan-400 outline-none text-sm"
                      placeholder="Enter learning objective..."
                    />
                    <button
                      onClick={addObjective}
                      className="px-4 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/20"
                    >
                      ADD
                    </button>
                  </div>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {request.learningObjectives.map((obj, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm bg-green-500/10 p-2">
                        <span className="text-cyan-400">{i + 1}.</span>
                        <span className="flex-1">{obj}</span>
                        <button
                          onClick={() => removeObjective(i)}
                          className="text-red-400 hover:text-red-300"
                        >
                          [X]
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Custom instructions */}
                <div className="border border-green-500/30 p-4">
                  <label className="block text-cyan-400 mb-3">
                    <span className="text-xs">[INS]</span> CUSTOM INSTRUCTIONS
                  </label>
                  <textarea
                    value={request.customInstructions}
                    onChange={(e) => setRequest({ ...request, customInstructions: e.target.value })}
                    className="w-full bg-black border border-green-500/50 p-2 text-green-500 focus:border-cyan-400 outline-none h-24 resize-none text-sm"
                    placeholder="Additional instructions for the simulation designer agent..."
                  />
                </div>
              </div>
            </div>

            {/* Generate button */}
            <div className="flex justify-center pt-4">
              <button
                onClick={generateSimulation}
                disabled={!request.system || request.faultScenarios.length === 0}
                className={`px-8 py-3 text-lg tracking-widest transition-all ${
                  request.system && request.faultScenarios.length > 0
                    ? "border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
                    : "border-2 border-green-500/30 text-green-500/30 cursor-not-allowed"
                }`}
              >
                [&gt;] GENERATE SIMULATION
              </button>
            </div>
          </div>
        )}

        {/* GENERATE TAB */}
        {activeTab === "generate" && (
          <div className="p-6 flex flex-col items-center justify-center min-h-[500px]">
            {isGenerating ? (
              <div className="text-center space-y-6 w-full max-w-md">
                <div className="text-cyan-400 text-xl animate-pulse">
                  TECHNICAL SIMULATION DESIGNER AGENT
                </div>
                <div className="text-green-500/70 text-sm">{generationStep}</div>

                {/* Progress bar */}
                <div className="border border-green-500/50 h-6 relative">
                  <div
                    className="h-full bg-cyan-400/30 transition-all duration-300"
                    style={{ width: `${generationProgress}%` }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center text-sm">
                    {generationProgress}%
                  </div>
                </div>

                {/* ASCII animation */}
                <pre className="text-green-500/50 text-xs">
                  {`
    ╔════════════════════════════╗
    ║  GENERATING SIMULATION...  ║
    ║  ████████████░░░░░░░░░░░░  ║
    ╚════════════════════════════╝
                  `}
                </pre>
              </div>
            ) : generatedSim ? (
              <div className="text-center space-y-4">
                <div className="text-cyan-400 text-2xl">GENERATION COMPLETE</div>
                <div className="text-green-500">
                  Simulation &quot;{generatedSim.title}&quot; has been created
                </div>
                <button
                  onClick={() => setActiveTab("preview")}
                  className="px-6 py-2 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/20"
                >
                  VIEW PREVIEW [&gt;]
                </button>
              </div>
            ) : (
              <div className="text-green-500/50">
                Configure and generate a simulation from the REQUEST tab
              </div>
            )}
          </div>
        )}

        {/* PREVIEW TAB */}
        {activeTab === "preview" && (
          <div className="p-6 space-y-6">
            {generatedSim ? (
              <>
                {/* Preview header */}
                <div className="flex justify-between items-center">
                  <div>
                    <h2 className="text-cyan-400 text-lg">{generatedSim.title}</h2>
                    <p className="text-green-500/70 text-sm">Preview and test your simulation</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={runTests}
                      className="px-4 py-2 border border-yellow-500 text-yellow-500 hover:bg-yellow-500/20 text-sm"
                    >
                      RUN TESTS
                    </button>
                    <button
                      onClick={() => setActiveTab("deploy")}
                      className="px-4 py-2 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/20 text-sm"
                    >
                      DEPLOY
                    </button>
                  </div>
                </div>

                {/* Preview iframe */}
                <div className="border border-green-500/50">
                  <div className="bg-green-500/10 px-4 py-2 border-b border-green-500/50 flex justify-between items-center">
                    <span className="text-sm">LIVE PREVIEW</span>
                    <div className="flex gap-2">
                      <button className="text-xs px-2 py-1 border border-green-500/50 hover:border-cyan-400">
                        DESKTOP
                      </button>
                      <button className="text-xs px-2 py-1 border border-green-500/50 hover:border-cyan-400">
                        TABLET
                      </button>
                      <button className="text-xs px-2 py-1 border border-green-500/50 hover:border-cyan-400">
                        MOBILE
                      </button>
                    </div>
                  </div>
                  <div className="h-96 bg-gray-900 flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-cyan-400 text-4xl mb-4">
                        {request.system}
                      </div>
                      <div className="text-green-500/70">
                        Interactive Simulation Preview
                      </div>
                      <div className="mt-4 text-sm text-green-500/50">
                        [Simulation would render here in production]
                      </div>
                    </div>
                  </div>
                </div>

                {/* Test results */}
                {testResults.length > 0 && (
                  <div className="border border-green-500/50 p-4">
                    <h3 className="text-cyan-400 mb-4">TEST RESULTS</h3>
                    <div className="space-y-2">
                      {testResults.map((result, i) => (
                        <div key={i} className="flex items-center gap-4 text-sm">
                          <span
                            className={`w-16 text-xs px-2 py-1 text-center ${
                              result.status === "pass"
                                ? "bg-green-500/20 text-green-400"
                                : result.status === "fail"
                                ? "bg-red-500/20 text-red-400"
                                : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {result.status.toUpperCase()}
                          </span>
                          <span className="w-48">{result.name}</span>
                          <span className="text-green-500/70">{result.message}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Code tabs */}
                <div className="border border-green-500/50">
                  <div className="bg-green-500/10 px-4 py-2 border-b border-green-500/50">
                    <span className="text-sm">GENERATED CODE</span>
                  </div>
                  <div className="p-4 max-h-64 overflow-auto">
                    <pre className="text-xs text-green-500/70">
                      {generatedSim.jsCode.substring(0, 500)}...
                    </pre>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center min-h-[400px] text-green-500/50">
                Generate a simulation first to preview
              </div>
            )}
          </div>
        )}

        {/* DEPLOY TAB */}
        {activeTab === "deploy" && (
          <div className="p-6 space-y-6">
            {generatedSim ? (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-cyan-400 text-xl mb-2">AUTO-DEPLOYMENT PIPELINE</h2>
                  <p className="text-green-500/70 text-sm">
                    Deploy simulation to production environment
                  </p>
                </div>

                {/* Deployment pipeline visualization */}
                <div className="border border-green-500/50 p-6">
                  <div className="flex justify-between items-center mb-8">
                    {["Minify", "Optimize", "Upload", "Thumbnail", "Metadata", "Library", "Link"].map(
                      (step, i) => (
                        <div key={step} className="flex flex-col items-center">
                          <div
                            className={`w-8 h-8 border flex items-center justify-center text-xs ${
                              deploymentStatus.toLowerCase().includes(step.toLowerCase())
                                ? "border-cyan-400 text-cyan-400 animate-pulse"
                                : "border-green-500/30 text-green-500/30"
                            }`}
                          >
                            {i + 1}
                          </div>
                          <span className="text-xs mt-2 text-green-500/70">{step}</span>
                        </div>
                      )
                    )}
                  </div>

                  {deploymentStatus && (
                    <div className="text-center text-cyan-400 animate-pulse">
                      {deploymentStatus}
                    </div>
                  )}
                </div>

                {/* Deployment options */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-green-500/30 p-4">
                    <h3 className="text-cyan-400 mb-3">TARGET MODULE</h3>
                    <select className="w-full bg-black border border-green-500/50 p-2 text-green-500 outline-none">
                      <option>Aviation Instruments</option>
                      <option>Emergency Procedures</option>
                      <option>Systems Knowledge</option>
                    </select>
                  </div>
                  <div className="border border-green-500/30 p-4">
                    <h3 className="text-cyan-400 mb-3">CDN REGION</h3>
                    <select className="w-full bg-black border border-green-500/50 p-2 text-green-500 outline-none">
                      <option>US-EAST</option>
                      <option>US-WEST</option>
                      <option>EU-WEST</option>
                      <option>ASIA-PACIFIC</option>
                    </select>
                  </div>
                </div>

                {/* Deploy button */}
                <div className="flex justify-center pt-4">
                  <button
                    onClick={deploySimulation}
                    disabled={isDeploying}
                    className={`px-8 py-3 text-lg tracking-widest ${
                      isDeploying
                        ? "border-2 border-yellow-500/50 text-yellow-500/50"
                        : "border-2 border-cyan-400 text-cyan-400 hover:bg-cyan-400 hover:text-black"
                    }`}
                  >
                    {isDeploying ? "DEPLOYING..." : "[>] DEPLOY TO PRODUCTION"}
                  </button>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center min-h-[400px] text-green-500/50">
                Generate and preview a simulation before deployment
              </div>
            )}
          </div>
        )}

        {/* VARIATIONS TAB */}
        {activeTab === "variations" && (
          <div className="p-6 space-y-6">
            {generatedSim ? (
              <>
                <div className="text-center mb-8">
                  <h2 className="text-cyan-400 text-xl mb-2">SIMULATION VARIATIONS</h2>
                  <p className="text-green-500/70 text-sm">
                    Automatically generate alternative versions
                  </p>
                </div>

                {/* Generate variations button */}
                {variations.length === 0 && (
                  <div className="flex justify-center mb-6">
                    <button
                      onClick={generateVariations}
                      className="px-6 py-2 border border-cyan-400 text-cyan-400 hover:bg-cyan-400/20"
                    >
                      GENERATE VARIATIONS
                    </button>
                  </div>
                )}

                {/* Variations grid */}
                {variations.length > 0 && (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {variations.map((variation) => (
                      <div
                        key={variation.id}
                        className={`border p-4 ${
                          variation.status === "ready"
                            ? "border-cyan-400"
                            : variation.status === "generating"
                            ? "border-yellow-500 animate-pulse"
                            : "border-green-500/30"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs px-2 py-1 bg-green-500/20">
                            {variation.type.toUpperCase()}
                          </span>
                          <span
                            className={`text-xs ${
                              variation.status === "ready"
                                ? "text-cyan-400"
                                : variation.status === "generating"
                                ? "text-yellow-500"
                                : "text-green-500/50"
                            }`}
                          >
                            {variation.status.toUpperCase()}
                          </span>
                        </div>
                        <h4 className="text-sm mb-1">{variation.title}</h4>
                        <p className="text-xs text-green-500/70">{variation.description}</p>
                        {variation.status === "ready" && (
                          <button className="mt-3 w-full py-1 border border-cyan-400/50 text-cyan-400 text-xs hover:bg-cyan-400/20">
                            PREVIEW
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* Variation types explanation */}
                <div className="border border-green-500/30 p-4 mt-6">
                  <h3 className="text-cyan-400 mb-3">VARIATION TYPES</h3>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-cyan-400">[ACF]</span> Aircraft Types
                      <p className="text-xs text-green-500/70">
                        Adapt simulation for different aircraft models
                      </p>
                    </div>
                    <div>
                      <span className="text-cyan-400">[FLT]</span> Fault Combinations
                      <p className="text-xs text-green-500/70">
                        Multiple simultaneous fault scenarios
                      </p>
                    </div>
                    <div>
                      <span className="text-cyan-400">[DIF]</span> Difficulty Modes
                      <p className="text-xs text-green-500/70">Progressive challenge levels</p>
                    </div>
                    <div>
                      <span className="text-cyan-400">[TME]</span> Time Challenges
                      <p className="text-xs text-green-500/70">Speed-run and timed modes</p>
                    </div>
                    <div>
                      <span className="text-cyan-400">[MP]</span> Multiplayer
                      <p className="text-xs text-green-500/70">Cooperative and competitive modes</p>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-center min-h-[400px] text-green-500/50">
                Generate a base simulation first to create variations
              </div>
            )}
          </div>
        )}
      </div>

      {/* Status bar */}
      <div className="border border-green-500/30 px-4 py-2 flex justify-between text-xs">
        <div className="flex gap-4">
          <span>
            SYS: <span className="text-cyan-400">{request.system || "NONE"}</span>
          </span>
          <span>
            FAULTS: <span className="text-cyan-400">{request.faultScenarios.length}</span>
          </span>
          <span>
            DIFF: <span className="text-cyan-400">{request.difficultyLevel.toUpperCase()}</span>
          </span>
        </div>
        <div className="flex gap-4">
          <span>
            STATUS:{" "}
            <span className={generatedSim ? "text-green-400" : "text-yellow-500"}>
              {generatedSim ? "READY" : "PENDING"}
            </span>
          </span>
          <span className="text-green-500/50">v2.0.0</span>
        </div>
      </div>
    </div>
  );
}

// Helper functions for generating sample code
function generateSampleHTML(request: SimulationRequest): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${request.system} Simulation</title>
  <link rel="stylesheet" href="styles.css">
</head>
<body>
  <div id="simulation-container">
    <header class="sim-header">
      <h1>${request.system}</h1>
      <div class="aircraft-type">${request.aircraftType}</div>
    </header>

    <main class="sim-main">
      <div class="instrument-panel">
        <!-- Instruments will be rendered here -->
      </div>

      <div class="control-panel">
        <button id="inject-fault">Inject Fault</button>
        <button id="reset">Reset</button>
      </div>
    </main>

    <aside class="scoring-panel">
      <div class="score">Score: <span id="score">0</span></div>
      <div class="timer">Time: <span id="timer">00:00</span></div>
    </aside>
  </div>

  <script src="simulation.js"></script>
</body>
</html>`;
}

function generateSampleJS(request: SimulationRequest): string {
  return `// ${request.system} Simulation
// Generated by Technical Simulation Designer Agent

class Simulation {
  constructor() {
    this.score = 0;
    this.faults = ${JSON.stringify(request.faultScenarios.map(f => f.id))};
    this.activeFault = null;
    this.difficulty = '${request.difficultyLevel}';

    this.init();
  }

  init() {
    this.setupInstruments();
    this.setupControls();
    this.startTimer();
  }

  setupInstruments() {
    // Initialize instrument displays
    const panel = document.querySelector('.instrument-panel');
    // Add instrument components based on system type
  }

  setupControls() {
    document.getElementById('inject-fault').addEventListener('click', () => {
      this.injectRandomFault();
    });

    document.getElementById('reset').addEventListener('click', () => {
      this.reset();
    });
  }

  injectRandomFault() {
    const faultIndex = Math.floor(Math.random() * this.faults.length);
    this.activeFault = this.faults[faultIndex];
    this.applyFaultEffects(this.activeFault);
  }

  applyFaultEffects(faultId) {
    switch(faultId) {
      ${request.faultScenarios.map(f => `
      case '${f.id}':
        // Apply ${f.name} effects
        console.log('Fault: ${f.description}');
        break;`).join('')}
    }
  }

  checkAnswer(answer) {
    if (answer === this.activeFault) {
      this.score += this.getPointsForDifficulty();
      return true;
    }
    return false;
  }

  getPointsForDifficulty() {
    const points = {
      'beginner': 10,
      'intermediate': 20,
      'advanced': 30,
      'expert': 50
    };
    return points[this.difficulty];
  }

  startTimer() {
    let seconds = 0;
    setInterval(() => {
      seconds++;
      const mins = Math.floor(seconds / 60).toString().padStart(2, '0');
      const secs = (seconds % 60).toString().padStart(2, '0');
      document.getElementById('timer').textContent = \`\${mins}:\${secs}\`;
    }, 1000);
  }

  reset() {
    this.score = 0;
    this.activeFault = null;
    document.getElementById('score').textContent = '0';
  }
}

// Initialize simulation
const sim = new Simulation();`;
}

function generateSampleCSS(request: SimulationRequest): string {
  const isRetro = request.visualStyle === 'retro';

  return `/* ${request.system} Simulation Styles */
/* Visual Style: ${request.visualStyle} */

:root {
  --primary: ${isRetro ? '#00ff00' : '#3b82f6'};
  --background: ${isRetro ? '#000000' : '#1e293b'};
  --text: ${isRetro ? '#00ff00' : '#f8fafc'};
  --accent: ${isRetro ? '#00ffff' : '#60a5fa'};
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: ${isRetro ? "'Courier New', monospace" : "'Inter', sans-serif"};
  background: var(--background);
  color: var(--text);
  min-height: 100vh;
}

#simulation-container {
  display: grid;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
  padding: 1rem;
}

.sim-header {
  text-align: center;
  padding: 1rem;
  border-bottom: 2px solid var(--primary);
}

.sim-header h1 {
  font-size: 2rem;
  ${isRetro ? 'text-transform: uppercase; letter-spacing: 0.2em;' : ''}
}

.instrument-panel {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;
  padding: 2rem;
}

.control-panel {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 1rem;
}

.control-panel button {
  padding: 0.75rem 1.5rem;
  background: transparent;
  border: 2px solid var(--primary);
  color: var(--primary);
  cursor: pointer;
  ${isRetro ? 'text-transform: uppercase; font-family: monospace;' : 'border-radius: 0.5rem;'}
  transition: all 0.2s;
}

.control-panel button:hover {
  background: var(--primary);
  color: var(--background);
}

.scoring-panel {
  display: flex;
  justify-content: space-between;
  padding: 1rem;
  border-top: 2px solid var(--primary);
  font-size: 1.25rem;
}

@media (max-width: 768px) {
  .instrument-panel {
    grid-template-columns: repeat(2, 1fr);
  }
}`;
}

function generateHelpDocs(request: SimulationRequest): string {
  return `# ${request.system} Simulation Help

## Overview
This simulation helps you understand and diagnose faults in the ${request.system} of a ${request.aircraftType}.

## Learning Objectives
${request.learningObjectives.map((obj, i) => `${i + 1}. ${obj}`).join('\n')}

## Fault Scenarios
${request.faultScenarios.map(f => `- **${f.name}**: ${f.description}`).join('\n')}

## Scoring
- Correct fault identification: 40 points
- Correct procedure: 40 points
- Time bonus: Up to 20 points

## Controls
- **Inject Fault**: Randomly introduces a fault scenario
- **Reset**: Resets the simulation to initial state

## Tips
- Watch for subtle changes in instrument readings
- Compare multiple instruments to cross-check
- Remember normal operating ranges for each instrument
`;
}
