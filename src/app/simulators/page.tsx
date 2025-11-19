"use client";

import { useState } from "react";
import Link from "next/link";
import { SimulatorCard, SimulatorData } from "@/components/simulators/SimulatorCard";
import { ArcadeCabinet } from "@/components/simulators/ArcadeCabinet";
import { Gamepad2, ArrowLeft, Trophy } from "lucide-react";

// CAET Training Simulators Data
const simulators: SimulatorData[] = [
  {
    id: "hangar-defender",
    title: "Hangar Defender",
    description: "Arcade-style game teaching aircraft troubleshooting fundamentals through engaging gameplay. Defend the hangar while solving maintenance challenges!",
    previewImage: "/simulators/hangar-defender.png",
    skills: ["Troubleshooting", "System Analysis", "Quick Decision Making", "Priority Assessment"],
    estimatedTime: "15-30 min",
    difficulty: "Beginner",
    leaderboard: [
      { rank: 1, name: "ACE_TECH", score: 125000 },
      { rank: 2, name: "SkyMech99", score: 98500 },
      { rank: 3, name: "WrenchMaster", score: 87200 },
    ],
  },
  {
    id: "relay-logic-trainer",
    title: "Relay Logic Trainer",
    description: "Interactive relay troubleshooting exercises. Master the art of tracing circuits and identifying faulty relays in complex aircraft systems.",
    previewImage: "/simulators/relay-logic.png",
    skills: ["Circuit Tracing", "Relay Systems", "Logic Analysis", "Schematic Reading"],
    estimatedTime: "20-40 min",
    difficulty: "Intermediate",
    leaderboard: [
      { rank: 1, name: "CircuitPro", score: 45000 },
      { rank: 2, name: "RelayKing", score: 42300 },
      { rank: 3, name: "LogicLord", score: 38900 },
    ],
  },
  {
    id: "pitot-static-simulator",
    title: "Pitot-Static Simulator",
    description: "Practice system testing procedures for pitot-static instruments. Learn proper leak testing, calibration, and troubleshooting techniques.",
    previewImage: "/simulators/pitot-static.png",
    skills: ["Pitot-Static Systems", "Leak Testing", "Calibration", "Instrument Procedures"],
    estimatedTime: "25-45 min",
    difficulty: "Intermediate",
    leaderboard: [
      { rank: 1, name: "PressurePro", score: 67800 },
      { rank: 2, name: "StaticAce", score: 63200 },
      { rank: 3, name: "PitotMaster", score: 59100 },
    ],
  },
  {
    id: "transponder-test-bench",
    title: "Transponder Test Bench",
    description: "Comprehensive Mode S and ADS-B testing simulator. Learn to test, verify, and troubleshoot modern transponder systems.",
    previewImage: "/simulators/transponder.png",
    skills: ["Mode S Testing", "ADS-B Verification", "Squawk Codes", "Altitude Encoding"],
    estimatedTime: "30-50 min",
    difficulty: "Advanced",
    leaderboard: [
      { rank: 1, name: "SquawkPro", score: 89400 },
      { rank: 2, name: "ADSBtech", score: 82100 },
      { rank: 3, name: "ModeSMaster", score: 78600 },
    ],
  },
  {
    id: "multimeter-challenge",
    title: "Multimeter Challenge",
    description: "Master measurement techniques with progressively challenging electrical scenarios. Learn proper multimeter usage for aviation maintenance.",
    previewImage: "/simulators/multimeter.png",
    skills: ["Voltage Measurement", "Resistance Testing", "Continuity Checks", "Current Measurement"],
    estimatedTime: "15-25 min",
    difficulty: "Beginner",
    leaderboard: [
      { rank: 1, name: "OhmNinja", score: 54200 },
      { rank: 2, name: "VoltViper", score: 51800 },
      { rank: 3, name: "MeterMaven", score: 48300 },
    ],
  },
  {
    id: "oscilloscope-lab",
    title: "Oscilloscope Lab",
    description: "Advanced waveform analysis training. Interpret signals, identify anomalies, and diagnose issues using oscilloscope techniques.",
    previewImage: "/simulators/oscilloscope.png",
    skills: ["Waveform Analysis", "Signal Interpretation", "Frequency Measurement", "Anomaly Detection"],
    estimatedTime: "35-55 min",
    difficulty: "Advanced",
    leaderboard: [
      { rank: 1, name: "WaveWizard", score: 112000 },
      { rank: 2, name: "ScopeSage", score: 105400 },
      { rank: 3, name: "SignalPro", score: 98700 },
    ],
  },
  {
    id: "wire-repair-station",
    title: "Wire Repair Station",
    description: "Learn proper wire splicing techniques for aircraft maintenance. Practice crimping, soldering, and repair procedures to aviation standards.",
    previewImage: "/simulators/wire-repair.png",
    skills: ["Wire Splicing", "Crimping", "Soldering", "Wire Identification", "Repair Standards"],
    estimatedTime: "20-35 min",
    difficulty: "Intermediate",
    leaderboard: [
      { rank: 1, name: "SpliceKing", score: 73600 },
      { rank: 2, name: "CrimpChamp", score: 69200 },
      { rank: 3, name: "WireWarden", score: 64800 },
    ],
  },
  {
    id: "gyroscope-portal",
    title: "Gyroscope Portal",
    description: "Deep dive into gyroscopic instrument understanding. Explore attitude indicators, heading indicators, and turn coordinators.",
    previewImage: "/simulators/gyroscope.png",
    skills: ["Gyroscopic Principles", "Attitude Indicators", "Heading Systems", "Precession Understanding"],
    estimatedTime: "25-40 min",
    difficulty: "Intermediate",
    leaderboard: [
      { rank: 1, name: "GyroGuru", score: 81300 },
      { rank: 2, name: "SpinDoctor", score: 76900 },
      { rank: 3, name: "PrecessionPro", score: 71400 },
    ],
  },
];

export default function SimulatorsPage() {
  const [activeSimulator, setActiveSimulator] = useState<SimulatorData | null>(null);

  const handleLaunch = (simulator: SimulatorData) => {
    setActiveSimulator(simulator);
  };

  const handleClose = () => {
    setActiveSimulator(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-purple-950/20 to-gray-950">
      {/* Animated background grid */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(139,92,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.03)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* Header */}
      <header className="relative border-b border-purple-500/30 bg-black/50 backdrop-blur-sm">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <Link
              href="/dashboard"
              className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Dashboard</span>
            </Link>

            <div className="flex items-center gap-2 text-yellow-400">
              <Trophy className="w-5 h-5" />
              <span className="text-sm font-bold">GLOBAL RANKINGS</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 md:py-16">
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <Gamepad2 className="w-10 h-10 md:w-12 md:h-12 text-purple-400" />
            <h1 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
              SIMULATOR HUB
            </h1>
          </div>
          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-4">
            CAET Training Arcade
          </p>
          <p className="text-sm text-gray-500 max-w-3xl mx-auto">
            Master aviation maintenance skills through interactive simulations.
            Each simulator teaches critical competencies with hands-on practice and real-time feedback.
          </p>

          {/* Stats bar */}
          <div className="flex justify-center gap-8 mt-8 text-sm">
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400">{simulators.length}</div>
              <div className="text-gray-500">Simulators</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-400">32+</div>
              <div className="text-gray-500">Skills</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-pink-400">5h+</div>
              <div className="text-gray-500">Training</div>
            </div>
          </div>
        </div>
      </section>

      {/* Simulator Grid */}
      <section className="relative pb-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {simulators.map((simulator) => (
              <SimulatorCard
                key={simulator.id}
                simulator={simulator}
                onLaunch={handleLaunch}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer decoration */}
      <div className="fixed bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />

      {/* Arcade Cabinet Modal */}
      {activeSimulator && (
        <ArcadeCabinet simulator={activeSimulator} onClose={handleClose} />
      )}
    </div>
  );
}
