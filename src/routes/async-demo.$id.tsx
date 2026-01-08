import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, Timer, Zap, Clock, Loader2 } from 'lucide-react'
import { Skeleton } from '../components/ui/skeleton'
import { Button } from '../components/ui/button'

// Mock data for different IDs
const mockData: Record<string, { title: string; description: string; features: string[] }> = {
    '1': {
        title: 'Project Alpha',
        description: 'A cutting-edge AI-powered analytics dashboard built with TanStack Start.',
        features: ['Real-time analytics', 'AI predictions', 'Custom dashboards', 'Team collaboration'],
    },
    '2': {
        title: 'Project Beta',
        description: 'A next-generation e-commerce platform with blazing-fast performance.',
        features: ['Instant checkout', 'Product search', 'Inventory sync', 'Payment integration'],
    },
}

// Route with loader that has artificial delay
export const Route = createFileRoute('/async-demo/$id')({
    // The loader function - this runs before the component renders
    loader: async ({ params }) => {
        // Artificial 3-second delay to demonstrate loading states
        await new Promise((resolve) => setTimeout(resolve, 3000))

        // Return mock data based on ID (or default fallback)
        return (
            mockData[params.id] || {
                title: `Project ${params.id}`,
                description: 'A dynamically loaded project based on the URL parameter.',
                features: ['Feature 1', 'Feature 2', 'Feature 3'],
            }
        )
    },

    // Show the pending component immediately (0ms threshold)
    pendingMs: 0,

    // The pending component - shown while loader is running
    pendingComponent: SuspensePending,

    component: AsyncDemoPage,
})

// Beautiful skeleton loading state
function SuspensePending() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
            {/* Header skeleton */}
            <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-gray-400">
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Museum</span>
                    </div>
                    <h1 className="text-lg font-semibold text-pink-400">Exhibit C</h1>
                </div>
            </header>

            <main className="max-w-4xl mx-auto px-6 py-12">
                {/* Loading indicator */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-pink-500/10 text-pink-400 mb-6">
                        <Loader2 className="w-5 h-5 animate-spin" />
                        <span className="font-medium">Loading data from server...</span>
                    </div>

                    <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
                        <Clock className="w-4 h-4" />
                        <span>This loader has a 3-second artificial delay</span>
                    </div>
                </div>

                {/* Skeleton content */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 space-y-6">
                    {/* Title skeleton */}
                    <Skeleton className="h-10 w-3/4" />

                    {/* Description skeleton */}
                    <div className="space-y-3">
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                    </div>

                    {/* Features skeleton */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                        <Skeleton className="h-12 rounded-lg" />
                        <Skeleton className="h-12 rounded-lg" />
                        <Skeleton className="h-12 rounded-lg" />
                        <Skeleton className="h-12 rounded-lg" />
                    </div>
                </div>

                {/* Explanation box */}
                <div className="mt-8 bg-gradient-to-r from-pink-500/10 to-purple-500/10 border border-pink-500/20 rounded-xl p-6">
                    <h2 className="text-lg font-semibold text-white mb-2">🎯 What's happening right now?</h2>
                    <p className="text-gray-300">
                        You're seeing a <span className="text-pink-400 font-semibold">pendingComponent</span> — a beautiful skeleton UI
                        that appears automatically while the route's <code className="px-2 py-1 bg-slate-800 rounded text-cyan-400">loader</code> is fetching data.
                        No <code className="px-2 py-1 bg-slate-800 rounded text-red-400">isLoading</code> state needed!
                    </p>
                </div>
            </main>
        </div>
    )
}

// The actual page component - only renders after loader completes
function AsyncDemoPage() {
    const data = Route.useLoaderData()

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
            {/* Header */}
            <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Museum</span>
                    </Link>
                    <h1 className="text-lg font-semibold text-pink-400">Exhibit C</h1>
                </div>
            </header>

            {/* Main content */}
            <main className="max-w-4xl mx-auto px-6 py-12">
                {/* Title section */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-500/10 text-pink-400 text-sm font-medium mb-6">
                        <Timer className="w-4 h-4" />
                        Suspense Demo
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                        The Suspense Chamber
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Data loaded! No isLoading booleans were harmed in the making of this page.
                    </p>
                </div>

                {/* Success indicator */}
                <div className="flex items-center justify-center gap-3 mb-8">
                    <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full text-green-400">
                        <Zap className="w-4 h-4" />
                        <span className="text-sm font-medium">Data loaded after 3 seconds!</span>
                    </div>
                </div>

                {/* Loaded content */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-8 space-y-6">
                    <h2 className="text-3xl font-bold text-white">{data.title}</h2>
                    <p className="text-gray-300 text-lg">{data.description}</p>

                    <div className="grid grid-cols-2 gap-4 pt-4">
                        {data.features.map((feature, index) => (
                            <div
                                key={index}
                                className="flex items-center gap-3 px-4 py-3 bg-slate-700/50 border border-slate-600 rounded-lg"
                            >
                                <div className="w-2 h-2 rounded-full bg-pink-400" />
                                <span className="text-gray-200">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* How it works */}
                <div className="mt-8 bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">📝 How it works</h3>
                    <pre className="bg-slate-900 rounded-lg p-4 overflow-x-auto text-sm">
                        <code className="text-gray-300">
                            {`export const Route = createFileRoute('/async-demo/$id')({
  // Async loader with artificial delay
  loader: async ({ params }) => {
    await new Promise(r => setTimeout(r, 3000))
    return fetchData(params.id)
  },

  // Show pending UI immediately
  pendingMs: 0,

  // Skeleton component shown during loading
  pendingComponent: () => <SkeletonUI />,

  component: ActualPage,
})`}
                        </code>
                    </pre>
                </div>

                {/* Navigation to test with different IDs */}
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                    <Link to="/async-demo/$id" params={{ id: '1' }}>
                        <Button variant="outline">Load Project 1</Button>
                    </Link>
                    <Link to="/async-demo/$id" params={{ id: '2' }}>
                        <Button variant="outline">Load Project 2</Button>
                    </Link>
                    <Link to="/async-demo/$id" params={{ id: '3' }}>
                        <Button variant="outline">Load Project 3</Button>
                    </Link>
                </div>
            </main>
        </div>
    )
}
