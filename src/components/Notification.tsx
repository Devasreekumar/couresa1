import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { Bell, CheckCircle, Info, AlertCircle } from 'lucide-react';

interface NotificationProps {
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  message: string;
}

export function Notification({ type, title, message }: NotificationProps) {
  const icons = {
    success: <CheckCircle className="h-5 w-5" />,
    info: <Info className="h-5 w-5" />,
    warning: <Bell className="h-5 w-5" />,
    error: <AlertCircle className="h-5 w-5" />,
  };

  const variants = {
    success: 'default',
    info: 'default',
    warning: 'default',
    error: 'destructive',
  } as const;

  return (
    <Alert variant={variants[type]} className="mb-4">
      {icons[type]}
      <AlertTitle>{title}</AlertTitle>
      <AlertDescription>{message}</AlertDescription>
    </Alert>
  );
}
