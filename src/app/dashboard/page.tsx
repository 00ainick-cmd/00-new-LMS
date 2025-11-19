import { Button } from "@/components/ui/button"

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-sm font-medium text-muted-foreground">Courses in Progress</h3>
          <p className="text-2xl font-bold mt-2">3</p>
        </div>
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-sm font-medium text-muted-foreground">Completed Modules</h3>
          <p className="text-2xl font-bold mt-2">12</p>
        </div>
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-sm font-medium text-muted-foreground">Total Points</h3>
          <p className="text-2xl font-bold mt-2">450</p>
        </div>
        <div className="bg-card rounded-lg p-6 border">
          <h3 className="text-sm font-medium text-muted-foreground">Badges Earned</h3>
          <p className="text-2xl font-bold mt-2">5</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-lg p-6 border">
          <h2 className="text-xl font-semibold mb-4">Continue Learning</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <p className="font-medium">React Fundamentals</p>
                <p className="text-sm text-muted-foreground">Module 3: React Hooks</p>
              </div>
              <Button size="sm">Continue</Button>
            </div>
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <p className="font-medium">JavaScript Basics</p>
                <p className="text-sm text-muted-foreground">Module 4: DOM Manipulation</p>
              </div>
              <Button size="sm">Continue</Button>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border">
          <h2 className="text-xl font-semibold mb-4">Recent Badges</h2>
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground">⭐</span>
              </div>
              <div>
                <p className="font-medium">First Steps</p>
                <p className="text-sm text-muted-foreground">+10 points</p>
              </div>
            </div>
            <div className="flex items-center gap-4 p-4 bg-muted rounded-lg">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-primary-foreground">🔥</span>
              </div>
              <div>
                <p className="font-medium">Week Warrior</p>
                <p className="text-sm text-muted-foreground">+25 points</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
