import { createFileRoute, Link } from '@tanstack/react-router'
import {
  Route as RouteIcon,
  FlaskConical,
  Timer,
  ArrowRight,
  Sparkles,
} from 'lucide-react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '../components/ui/card'

export const Route = createFileRoute('/')({ component: LandingPage })

function LandingPage() {
  const exhibits = [
    {
      to: '/routing' as const,
      icon: <RouteIcon className="w-10 h-10" />,
      title: 'The Hall of Type-Safe Routing',
      description:
        'Discover how TanStack prevents broken links before they happen. No more 404s from typos.',
      color: 'from-cyan-400 to-cyan-600',
      iconBg: 'bg-cyan-500/10 text-cyan-400',
    },
    {
      to: '/state-lab' as const,
      icon: <FlaskConical className="w-10 h-10" />,
      title: 'The URL State Lab',
      description:
        'Witness state living in the URL, not useState. The URL becomes your source of truth.',
      color: 'from-purple-400 to-purple-600',
      iconBg: 'bg-purple-500/10 text-purple-400',
    },
    {
      to: '/async-demo/1' as const,
      icon: <Timer className="w-10 h-10" />,
      title: 'The Suspense Chamber',
      description:
        'Experience elegant loading states without manual isLoading booleans. Pure React Suspense magic.',
      color: 'from-pink-400 to-pink-600',
      iconBg: 'bg-pink-500/10 text-pink-400',
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Hero Section */}
      <section className="relative py-24 px-6 text-center overflow-hidden">
        {/* Animated background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
            <span className="text-sm font-medium text-gray-400 uppercase tracking-widest">
              Interactive Demo
            </span>
            <Sparkles className="w-8 h-8 text-yellow-400 animate-pulse" />
          </div>

          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight">
            Welcome to the{' '}
            <span className="bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Post-Next.js Era
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto">
            You're inside{' '}
            <span className="text-cyan-400 font-semibold">The TanStack Showcase Museum</span>
          </p>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-12">
            This entire website is a living demo built with TanStack Start and TanStack Router.
            Each exhibit below demonstrates a unique feature — and explains what it's doing as it does it.
          </p>

          {/* Quick links to async demos */}
          <div className="flex justify-center gap-4 mb-8">
            <Link
              to="/async-demo/$id"
              params={{ id: '1' }}
              className="text-sm text-gray-400 hover:text-cyan-400 transition-colors underline underline-offset-4"
            >
              Test Suspense with ID 1
            </Link>
            <span className="text-gray-600">|</span>
            <Link
              to="/async-demo/$id"
              params={{ id: '2' }}
              className="text-sm text-gray-400 hover:text-purple-400 transition-colors underline underline-offset-4"
            >
              Test Suspense with ID 2
            </Link>
          </div>
        </div>
      </section>

      {/* Exhibit Cards */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-white text-center mb-12">
          Choose Your Exhibit
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {exhibits.map((exhibit) => (
            <Link key={exhibit.to} to={exhibit.to} className="group block">
              <Card className="h-full hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 hover:-translate-y-2 cursor-pointer">
                <CardHeader>
                  <div
                    className={`inline-flex p-4 rounded-xl mb-4 ${exhibit.iconBg} group-hover:scale-110 transition-transform duration-300`}
                  >
                    {exhibit.icon}
                  </div>
                  <CardTitle className="flex items-center gap-2">
                    {exhibit.title}
                    <ArrowRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base">
                    {exhibit.description}
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 text-center border-t border-slate-800">
        <p className="text-gray-500 text-sm">
          Built with TanStack Start • A demonstration of type-safe, URL-first routing
        </p>
      </footer>
    </div>
  )
}
