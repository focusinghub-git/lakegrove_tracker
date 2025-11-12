import { Outlet } from 'react-router-dom';
import { Toaster } from '@/hooks/use-toast';

export const AuthLayout = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Toaster />
      <div className="w-full max-w-md">
        <Outlet />
      </div>
    </div>
  );
};

