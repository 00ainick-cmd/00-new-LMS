'use client'

import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Wrench, Clock, Mail } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function MaintenancePage() {
  const [blinking, setBlinking] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setBlinking(prev => !prev)
    }, 500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 overflow-hidden">
      {/* CRT scan line effect */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(0,0,0,0.3)_2px,rgba(0,0,0,0.3)_4px)]" />
      </div>

      <div className="relative max-w-2xl w-full">
        {/* Arcade cabinet frame */}
        <div className="border-8 border-yellow-500 rounded-lg bg-gray-900 p-8 shadow-[0_0_60px_rgba(234,179,8,0.3)]">
          {/* Screen area */}
          <div className="bg-black border-4 border-gray-700 rounded p-8 relative overflow-hidden">
            {/* Static noise effect */}
            <div className="absolute inset-0 opacity-5">
              <div className="w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIiB4PSIwIiB5PSIwIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjMwMCIgaGVpZ2h0PSIzMDAiIGZpbHRlcj0idXJsKCNhKSIgb3BhY2l0eT0iMC4wNSIvPjwvc3ZnPg==')]" />
            </div>

            <div className="relative z-10 text-center">
              {/* OUT OF ORDER sign */}
              <motion.div
                animate={{ rotate: [-2, 2, -2] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="inline-block mb-6"
              >
                <div className="bg-red-600 text-white px-8 py-4 font-bold text-3xl font-mono tracking-widest transform -rotate-3 shadow-lg">
                  OUT OF ORDER
                </div>
              </motion.div>

              {/* Blinking maintenance icon */}
              <motion.div
                animate={{ opacity: blinking ? 1 : 0.3 }}
                className="mb-6"
              >
                <Wrench className="w-16 h-16 text-yellow-500 mx-auto" />
              </motion.div>

              {/* Message */}
              <h1 className="text-2xl font-bold text-green-500 font-mono mb-4 tracking-wider">
                SYSTEM MAINTENANCE
              </h1>

              <div className="text-green-400 font-mono space-y-2 mb-6">
                <p className="text-sm">
                  &gt; Upgrading game systems...
                </p>
                <p className="text-sm">
                  &gt; Installing new achievements...
                </p>
                <p className="text-sm">
                  &gt; Polishing pixels...
                </p>
                <motion.p
                  animate={{ opacity: [1, 0, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                  className="text-sm"
                >
                  &gt; Please stand by_
                </motion.p>
              </div>

              {/* Estimated time */}
              <div className="bg-gray-800 rounded p-4 mb-6">
                <div className="flex items-center justify-center gap-2 text-yellow-500 mb-2">
                  <Clock className="w-4 h-4" />
                  <span className="font-mono text-sm">ESTIMATED DOWNTIME</span>
                </div>
                <div className="text-3xl font-bold font-mono text-white">
                  2:00:00
                </div>
              </div>

              {/* Contact */}
              <div className="text-gray-400 text-xs font-mono">
                <p className="mb-2">INSERT COIN TO CONTINUE... JUST KIDDING!</p>
                <Button
                  variant="outline"
                  size="sm"
                  className="border-green-500 text-green-500 hover:bg-green-500/10"
                  asChild
                >
                  <a href="mailto:support@lmsarcade.com">
                    <Mail className="w-3 h-3 mr-2" />
                    Contact Support
                  </a>
                </Button>
              </div>
            </div>
          </div>

          {/* Arcade cabinet controls */}
          <div className="flex justify-center gap-4 mt-6">
            <div className="w-12 h-12 rounded-full bg-red-500 shadow-lg border-4 border-red-700" />
            <div className="w-12 h-12 rounded-full bg-blue-500 shadow-lg border-4 border-blue-700" />
            <div className="w-12 h-12 rounded-full bg-yellow-500 shadow-lg border-4 border-yellow-700" />
            <div className="w-12 h-12 rounded-full bg-green-500 shadow-lg border-4 border-green-700" />
          </div>
        </div>

        {/* Coin slot */}
        <div className="absolute bottom-[-20px] left-1/2 transform -translate-x-1/2">
          <div className="bg-gray-800 px-6 py-2 rounded border-2 border-gray-600">
            <div className="w-16 h-1 bg-black rounded" />
          </div>
        </div>
      </div>
    </div>
  )
}
