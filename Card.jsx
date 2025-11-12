export function Card({ className="", children }){ return <div className={`bg-white border rounded-3xl ${className}`}>{children}</div>}
export function CardHeader({ children, className=""}){ return <div className={`p-4 ${className}`}>{children}</div>}
export function CardTitle({ children, className=""}){ return <div className={`text-lg font-semibold ${className}`}>{children}</div>}
export function CardDescription({ children, className=""}){ return <div className={`text-sm text-neutral-600 ${className}`}>{children}</div>}
