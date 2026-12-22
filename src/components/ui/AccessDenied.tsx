import React from 'react';
import { Bell } from 'lucide-react';
import './AccessDenied.css';

interface AccessDeniedProps {
  title?: string;
  message: string;
  subtitle?: string;
  icon?: React.ReactNode;
}

const AccessDenied: React.FC<AccessDeniedProps> = ({ 
  title = "Access Denied",
  message,
  subtitle = "Please contact your administrator for access",
  icon
}) => {
  return (
    <div className="gm-access-denied bg-yellow-900/20 border border-yellow-500 rounded-lg p-6 text-center">
      <div className="flex flex-col items-center gap-4">
        <div className="p-3 bg-yellow-500/10 rounded-full">
          {icon || <Bell className="h-8 w-8 text-[#C5C9D0]" />}
        </div>
        <div>
          <h3 className="text-lg font-semibold text-[#C5C9D0] mb-2">{title}</h3>
          <p className="text-[#E6E8EC]">{message}</p>
          {subtitle && (
            <p className="text-[#C5C9D0]/70 text-sm mt-1">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AccessDenied;