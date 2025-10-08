"use client";
import React, { createContext, useContext, useState, ReactNode } from 'react';

interface PaginationContextType {
  currentPage: number;
  nextPage: () => void;
}

const PaginationContext = createContext<PaginationContextType | undefined>(undefined);

export const usePagination = (): PaginationContextType => {
  const context = useContext(PaginationContext);
  if (!context) {
    throw new Error('usePagination must be used within a PaginationProvider');
  }
  return context;
};

interface PaginationProviderProps {
  children: ReactNode;
}

export const PaginationProvider: React.FC<PaginationProviderProps> = ({ children }) => {
  const [currentPage, setCurrentPage] = useState<number>(1);

  const nextPage = () => {
    setCurrentPage((prevPage) => prevPage + 1);
  };

  return (
    <PaginationContext.Provider value={{ currentPage, nextPage }}>
      {children}
    </PaginationContext.Provider>
  );
};
