import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, AlertTriangle, CheckCircle, Shield } from 'lucide-react'
import { Button } from '../components/ui/button'
import { CodeBlock } from '../components/code-block'

export const Route = createFileRoute('/routing')({ component: RoutingExhibit })

function RoutingExhibit() {
    const traditionalCode = `// ❌ Traditional string-based routing
<a href="/user/123/settings">
  Go to Settings
</a>

// Problems:
// - Typo: "/user/123/settigns" → 404!
// - ID change: "/user/123" → "/users/123" 
//   Now every link is broken!
// - No compiler help whatsoever`

    const tanstackCode = `// ✅ TanStack Type-Safe Routing
<Link
  to="/user/$userId/settings"
  params={{ userId: '123' }}
>
  Go to Settings
</Link>

// Benefits:
// - Typos caught at compile time!
// - Route changes = instant TypeScript errors
// - Full autocomplete for routes & params`

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
            {/* Header */}
            <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Museum</span>
                    </Link>
                    <h1 className="text-lg font-semibold text-cyan-400">Exhibit A</h1>
                </div>
            </header>

            {/* Main content */}
            <main className="max-w-6xl mx-auto px-6 py-12">
                {/* Title section */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-medium mb-6">
                        <Shield className="w-4 h-4" />
                        Type Safety Demo
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                        The Hall of Type-Safe Routing
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Watch how TanStack Router catches broken links before they reach production
                    </p>
                </div>

                {/* Explanation box */}
                <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 rounded-xl p-6 mb-12">
                    <h2 className="text-lg font-semibold text-white mb-2">🎯 What's happening here?</h2>
                    <p className="text-gray-300">
                        Traditional routing uses strings like <code className="px-2 py-1 bg-slate-800 rounded text-red-400">&lt;a href="/path"&gt;</code>.
                        If you make a typo, you won't know until a user hits a 404. TanStack Router uses TypeScript to ensure every route and parameter is valid at compile time.
                    </p>
                </div>

                {/* Code comparison */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {/* Traditional approach */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-red-400" />
                            <h3 className="text-lg font-semibold text-red-400">The Dangerous Way</h3>
                        </div>
                        <CodeBlock variant="danger" title="String-based routing">
                            {traditionalCode}
                        </CodeBlock>
                    </div>

                    {/* TanStack approach */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <h3 className="text-lg font-semibold text-green-400">The TanStack Way</h3>
                        </div>
                        <CodeBlock variant="success" title="Type-safe <Link> component">
                            {tanstackCode}
                        </CodeBlock>
                    </div>
                </div>

                {/* Live demo section */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 text-center">
                    <h3 className="text-xl font-semibold text-white mb-4">
                        🔴 Live Demo: Type-Safe Navigation
                    </h3>
                    <p className="text-gray-400 mb-6">
                        This button uses TanStack's <code className="px-2 py-1 bg-slate-700 rounded text-cyan-400">&lt;Link&gt;</code> component.
                        The route "/" is validated at compile time — no runtime surprises!
                    </p>

                    <Link to="/">
                        <Button variant="neon" size="lg">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Navigate Home (Type-Safe!)
                        </Button>
                    </Link>

                    <p className="text-sm text-gray-500 mt-4">
                        ↑ If the "/" route didn't exist, TypeScript would show an error before this code could even run
                    </p>
                </div>

                {/* Key takeaways */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        {
                            title: 'Compile-Time Safety',
                            description: 'Invalid routes trigger TypeScript errors instantly',
                        },
                        {
                            title: 'Autocomplete',
                            description: 'Your IDE suggests valid routes as you type',
                        },
                        {
                            title: 'Refactor Confidence',
                            description: 'Change a route path and see all affected links immediately',
                        },
                    ].map((item) => (
                        <div key={item.title} className="bg-slate-800/30 border border-slate-700/50 rounded-lg p-4">
                            <h4 className="font-semibold text-white mb-2">{item.title}</h4>
                            <p className="text-sm text-gray-400">{item.description}</p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    )
}
