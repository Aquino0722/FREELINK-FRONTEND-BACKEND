import { FileQuestion } from 'lucide-react';

interface EmptyStateProps {
    title: string;
    description?: string;
    icon?: React.ReactNode;
    action?: React.ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <div className="mb-4 text-muted-foreground">
                {icon || <FileQuestion className="h-16 w-16" />}
            </div>
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            {description && <p className="mb-4 text-sm text-muted-foreground">{description}</p>}
            {action && <div>{action}</div>}
        </div>
    );
}
