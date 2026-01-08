import { createFileRoute, Link, useSearch } from '@tanstack/react-router'
import { ArrowLeft, FlaskConical, Link2, Database, Table, FormInput, CheckCircle } from 'lucide-react'
import { Button } from '../components/ui/button'

// Define the search params type
type FilterOption = 'all' | 'state' | 'ui'

type StateLabSearch = {
    filter: FilterOption
}

// Validate and type the search params
export const Route = createFileRoute('/state-lab')({
    validateSearch: (search: Record<string, unknown>): StateLabSearch => {
        return {
            filter: (['all', 'state', 'ui'].includes(search.filter as string)
                ? (search.filter as FilterOption)
                : 'all'),
        }
    },
    component: StateLabExhibit,
})

// Mock data for TanStack libraries
const libraries = [
    {
        id: 'query',
        name: 'TanStack Query',
        category: 'state' as const,
        description: 'Powerful async state management for TS/JS, React, Solid, Vue & Svelte',
        icon: <Database className="w-6 h-6" />,
        color: 'text-orange-400',
        bgColor: 'bg-orange-500/10',
    },
    {
        id: 'router',
        name: 'TanStack Router',
        category: 'state' as const,
        description: 'Type-safe routing with built-in search params and data loading',
        icon: <Link2 className="w-6 h-6" />,
        color: 'text-cyan-400',
        bgColor: 'bg-cyan-500/10',
    },
    {
        id: 'table',
        name: 'TanStack Table',
        category: 'ui' as const,
        description: 'Headless UI for building powerful tables & datagrids',
        icon: <Table className="w-6 h-6" />,
        color: 'text-purple-400',
        bgColor: 'bg-purple-500/10',
    },
    {
        id: 'form',
        name: 'TanStack Form',
        category: 'ui' as const,
        description: 'Headless, performant, and type-safe forms for React',
        icon: <FormInput className="w-6 h-6" />,
        color: 'text-green-400',
        bgColor: 'bg-green-500/10',
    },
]

function StateLabExhibit() {
    // Get the current filter from URL search params
    const { filter } = useSearch({ from: '/state-lab' })

    // Filter libraries based on URL state
    const filteredLibraries = libraries.filter((lib) => {
        if (filter === 'all') return true
        return lib.category === filter
    })

    const filterButtons: { value: FilterOption; label: string }[] = [
        { value: 'all', label: 'All' },
        { value: 'state', label: 'State Management' },
        { value: 'ui', label: 'UI Components' },
    ]

    return (
        <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
            {/* Header */}
            <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur-sm sticky top-0 z-10">
                <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
                        <ArrowLeft className="w-4 h-4" />
                        <span>Back to Museum</span>
                    </Link>
                    <h1 className="text-lg font-semibold text-purple-400">Exhibit B</h1>
                </div>
            </header>

            {/* Main content */}
            <main className="max-w-6xl mx-auto px-6 py-12">
                {/* Title section */}
                <div className="text-center mb-12">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 text-purple-400 text-sm font-medium mb-6">
                        <FlaskConical className="w-4 h-4" />
                        URL State Experiment
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                        The URL State Lab
                    </h1>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        State should live in the URL, not in React useState. Watch the URL change as you filter!
                    </p>
                </div>

                {/* URL Display Box - THE STAR OF THE SHOW */}
                <div className="bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-2 border-purple-500/30 rounded-xl p-6 mb-8">
                    <div className="flex items-center gap-2 mb-3">
                        <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                        <span className="text-sm font-medium text-gray-300">Current URL (Source of Truth)</span>
                    </div>
                    <div className="bg-slate-900 rounded-lg px-4 py-3 font-mono text-lg overflow-x-auto">
                        <span className="text-gray-500">http://localhost:3000</span>
                        <span className="text-white">/state-lab</span>
                        {filter !== 'all' && (
                            <span className="text-cyan-400">?filter={filter}</span>
                        )}
                    </div>
                    <p className="text-sm text-gray-400 mt-3">
                        ↑ This URL is the single source of truth. Refresh the page — your filter persists!
                    </p>
                </div>

                {/* Explanation box */}
                <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 mb-8">
                    <h2 className="text-lg font-semibold text-white mb-2">🧪 What's happening here?</h2>
                    <p className="text-gray-300 mb-4">
                        When you click a filter button, we <span className="text-red-400 font-semibold">don't</span> use <code className="px-2 py-1 bg-slate-700 rounded text-red-400">useState</code>.
                        Instead, we update the <span className="text-cyan-400 font-semibold">URL search params</span> using TanStack Router's type-safe <code className="px-2 py-1 bg-slate-700 rounded text-cyan-400">&lt;Link&gt;</code> component.
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-gray-300">Shareable links</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-gray-300">Browser back/forward works</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-gray-300">Page refresh preserves state</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-gray-300">Type-safe with validateSearch</span>
                        </div>
                    </div>
                </div>

                {/* Filter buttons - Uses Link, NOT useState! */}
                <div className="flex flex-wrap gap-3 mb-8">
                    <span className="text-gray-400 self-center">Filter by:</span>
                    {filterButtons.map((btn) => (
                        <Link
                            key={btn.value}
                            to="/state-lab"
                            search={{ filter: btn.value }}
                        >
                            <Button
                                variant={filter === btn.value ? 'default' : 'outline'}
                                size="sm"
                            >
                                {btn.label}
                            </Button>
                        </Link>
                    ))}
                </div>

                {/* Library cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredLibraries.map((lib) => (
                        <div
                            key={lib.id}
                            className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 hover:border-slate-600 transition-all duration-300"
                        >
                            <div className="flex items-start gap-4">
                                <div className={`p-3 rounded-lg ${lib.bgColor} ${lib.color}`}>
                                    {lib.icon}
                                </div>
                                <div>
                                    <h3 className="text-lg font-semibold text-white mb-1">{lib.name}</h3>
                                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${lib.bgColor} ${lib.color}`}>
                                        {lib.category === 'state' ? 'State Management' : 'UI Component'}
                                    </span>
                                    <p className="text-gray-400 mt-3">{lib.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {filteredLibraries.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No libraries found for this filter.
                    </div>
                )}

                {/* Code example */}
                <div className="mt-12 bg-slate-800/30 border border-slate-700/50 rounded-xl p-6">
                    <h3 className="text-lg font-semibold text-white mb-4">📝 How it works</h3>
                    <pre className="bg-slate-900 rounded-lg p-4 overflow-x-auto text-sm">
                        <code className="text-gray-300">
                            {`// Route definition with validateSearch
export const Route = createFileRoute('/state-lab')({
  validateSearch: (search): StateLabSearch => ({
    filter: ['all', 'state', 'ui'].includes(search.filter) 
      ? search.filter 
      : 'all',
  }),
})

// In component - read from URL
const { filter } = useSearch({ from: '/state-lab' })

// Update URL with Link (NOT useState!)
<Link to="/state-lab" search={{ filter: 'state' }}>
  <Button>State Management</Button>
</Link>`}
                        </code>
                    </pre>
                </div>
            </main>
        </div>
    )
}
