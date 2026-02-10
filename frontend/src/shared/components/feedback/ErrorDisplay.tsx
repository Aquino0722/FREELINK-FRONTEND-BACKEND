import { AlertCircle } from 'lucide-react';
import { Button } from '../ui/button';

interface ErrorDisplayProps {
    title?: string;
    message: string;
    onRetry?: () => void;
}

export function ErrorDisplay({ title = 'Error', message, onRetry }: ErrorDisplayProps) {
    return (
        <div className="flex flex-col items-center justify-center py-12 text-center">
            <AlertCircle className="mb-4 h-16 w-16 text-destructive" />
            <h3 className="mb-2 text-lg font-semibold">{title}</h3>
            <p className="mb-4 text-sm text-muted-foreground">{message}</p>
            {onRetry && (
                <Button onClick={onRetry} variant="outline">
                    Intentar nuevamente
                </Button>
            )}
        </div>
    );
}
