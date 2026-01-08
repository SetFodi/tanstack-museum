import { cn } from '../lib/utils'

interface CodeBlockProps {
    children: string
    language?: string
    title?: string
    className?: string
    variant?: 'danger' | 'success' | 'neutral'
}

export function CodeBlock({
    children,
    language = 'tsx',
    title,
    className,
    variant = 'neutral',
}: CodeBlockProps) {
    const borderColor = {
        danger: 'border-red-500/50',
        success: 'border-green-500/50',
        neutral: 'border-slate-600',
    }[variant]

    const headerBg = {
        danger: 'bg-red-500/10',
        success: 'bg-green-500/10',
        neutral: 'bg-slate-700/50',
    }[variant]

    return (
        <div
            className={cn(
                'rounded-lg border overflow-hidden',
                borderColor,
                className
            )}
        >
            {title && (
                <div className={cn('px-4 py-2 text-sm font-medium', headerBg)}>
                    <span className="text-gray-300">{title}</span>
                    {language && (
                        <span className="ml-2 text-xs text-gray-500 uppercase">
                            {language}
                        </span>
                    )}
                </div>
            )}
            <pre className="p-4 overflow-x-auto bg-slate-900/50">
                <code className="text-sm font-mono text-gray-300 whitespace-pre">
                    {children}
                </code>
            </pre>
        </div>
    )
}
