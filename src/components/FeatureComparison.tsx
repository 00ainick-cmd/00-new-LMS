'use client'

const features = [
  { name: 'Basic Courses', basic: true, pro: true, team5: true, team20: true, enterprise: true },
  { name: 'Advanced Courses', basic: false, pro: true, team5: true, team20: true, enterprise: true },
  { name: 'Progress Tracking', basic: true, pro: true, team5: true, team20: true, enterprise: true },
  { name: 'Certificates', basic: true, pro: true, team5: true, team20: true, enterprise: true },
  { name: 'Community Forum', basic: true, pro: true, team5: true, team20: true, enterprise: true },
  { name: 'Email Support', basic: true, pro: true, team5: true, team20: true, enterprise: true },
  { name: 'Priority Support', basic: false, pro: true, team5: true, team20: true, enterprise: true },
  { name: 'Downloadable Resources', basic: false, pro: true, team5: true, team20: true, enterprise: true },
  { name: '1-on-1 Mentorship', basic: false, pro: true, team5: true, team20: true, enterprise: true },
  { name: 'Team Dashboard', basic: false, pro: false, team5: true, team20: true, enterprise: true },
  { name: 'Custom Learning Paths', basic: false, pro: false, team5: true, team20: true, enterprise: true },
  { name: 'Slack Integration', basic: false, pro: false, team5: true, team20: true, enterprise: true },
  { name: 'API Access', basic: false, pro: false, team5: false, team20: true, enterprise: true },
  { name: 'SSO Integration', basic: false, pro: false, team5: false, team20: true, enterprise: true },
  { name: 'Phone Support', basic: false, pro: false, team5: false, team20: true, enterprise: true },
  { name: 'Unlimited Seats', basic: false, pro: false, team5: false, team20: false, enterprise: true },
  { name: 'Custom Integrations', basic: false, pro: false, team5: false, team20: false, enterprise: true },
  { name: 'Dedicated Account Manager', basic: false, pro: false, team5: false, team20: false, enterprise: true },
  { name: 'SLA Guarantee', basic: false, pro: false, team5: false, team20: false, enterprise: true },
]

export function FeatureComparison() {
  return (
    <div className="retro-card overflow-hidden">
      <h3 className="font-pixel text-xl text-center text-retro-cyan mb-6">
        FEATURE COMPARISON
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-retro-cyan">
              <th className="text-left font-pixel text-sm text-gray-400 py-3 px-4">
                FEATURE
              </th>
              <th className="text-center font-pixel text-sm text-gray-400 py-3 px-2">
                BASIC
              </th>
              <th className="text-center font-pixel text-sm text-retro-yellow py-3 px-2">
                PRO
              </th>
              <th className="text-center font-pixel text-sm text-gray-400 py-3 px-2">
                TEAM 5
              </th>
              <th className="text-center font-pixel text-sm text-gray-400 py-3 px-2">
                TEAM 20
              </th>
              <th className="text-center font-pixel text-sm text-gray-400 py-3 px-2">
                ENTERPRISE
              </th>
            </tr>
          </thead>
          <tbody>
            {features.map((feature, index) => (
              <tr
                key={feature.name}
                className={`${
                  index % 2 === 0 ? 'bg-retro-purple/30' : ''
                } hover:bg-retro-cyan/10 transition-colors`}
              >
                <td className="font-mono text-sm text-gray-300 py-3 px-4">
                  {feature.name}
                </td>
                <td className="text-center py-3 px-2">
                  {feature.basic ? (
                    <span className="text-retro-green">✓</span>
                  ) : (
                    <span className="text-gray-600">—</span>
                  )}
                </td>
                <td className="text-center py-3 px-2 bg-retro-yellow/5">
                  {feature.pro ? (
                    <span className="text-retro-green">✓</span>
                  ) : (
                    <span className="text-gray-600">—</span>
                  )}
                </td>
                <td className="text-center py-3 px-2">
                  {feature.team5 ? (
                    <span className="text-retro-green">✓</span>
                  ) : (
                    <span className="text-gray-600">—</span>
                  )}
                </td>
                <td className="text-center py-3 px-2">
                  {feature.team20 ? (
                    <span className="text-retro-green">✓</span>
                  ) : (
                    <span className="text-gray-600">—</span>
                  )}
                </td>
                <td className="text-center py-3 px-2">
                  {feature.enterprise ? (
                    <span className="text-retro-green">✓</span>
                  ) : (
                    <span className="text-gray-600">—</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
