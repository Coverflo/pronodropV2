"use client";
import { usePagination } from '@/context/PaginationContext';
import React from 'react';
import { BsPlusCircle } from 'react-icons/bs';

const PaginationButton: React.FC = () => {
  const { nextPage } = usePagination();

  return (
    <button onClick={nextPage} className="flex flex-row justify-center mb-4 items-center">
        <BsPlusCircle className="w-10 h-10 cursor-pointer" />
    </button>
  );
};

export default PaginationButton;