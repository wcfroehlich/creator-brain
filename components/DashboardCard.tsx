type DashboardCardProps = {
    title: string;
    children: React.ReactNode;
    className?: string;
  };
  
  export default function DashboardCard({
    title,
    children,
    className = "",
  }: DashboardCardProps) {
    return (
      <div
        className={`bg-zinc-900 rounded-2xl p-6 border border-zinc-800 ${className}`}
      >
        <h2 className="text-2xl font-semibold mb-4">
          {title}
        </h2>
  
        {children}
      </div>
    );
  }