import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

interface EnquiryContextValue {
  isOpen: boolean;
  subject: string | null;
  open: (subject?: string) => void;
  close: () => void;
}

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export const EnquiryProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [subject, setSubject] = useState<string | null>(null);

  const open = useCallback((nextSubject?: string) => {
    setSubject(nextSubject ?? null);
    setIsOpen(true);
  }, []);

  const close = useCallback(() => setIsOpen(false), []);

  const value = useMemo(
    () => ({ isOpen, subject, open, close }),
    [isOpen, subject, open, close]
  );

  return (
    <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useEnquiry = () => {
  const ctx = useContext(EnquiryContext);
  if (!ctx) throw new Error('useEnquiry must be used inside EnquiryProvider');
  return ctx;
};
