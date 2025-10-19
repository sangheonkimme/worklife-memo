import { useState, useEffect } from 'react';
import { Memo } from '@/types/memo';

const STORAGE_KEY = 'memos';

export const useMemos = () => {
  const [memos, setMemos] = useState<Memo[]>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      return parsed.map((memo: any) => ({
        ...memo,
        createdAt: new Date(memo.createdAt),
        updatedAt: new Date(memo.updatedAt),
      }));
    }
    return [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memos));
  }, [memos]);

  const addMemo = (memo: Omit<Memo, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newMemo: Memo = {
      ...memo,
      id: crypto.randomUUID(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    setMemos(prev => [newMemo, ...prev]);
    return newMemo;
  };

  const updateMemo = (id: string, updates: Partial<Memo>) => {
    setMemos(prev =>
      prev.map(memo =>
        memo.id === id
          ? { ...memo, ...updates, updatedAt: new Date() }
          : memo
      )
    );
  };

  const deleteMemo = (id: string) => {
    setMemos(prev => prev.filter(memo => memo.id !== id));
  };

  const togglePin = (id: string) => {
    setMemos(prev =>
      prev.map(memo =>
        memo.id === id
          ? { ...memo, isPinned: !memo.isPinned, updatedAt: new Date() }
          : memo
      )
    );
  };

  const searchMemos = (query: string) => {
    if (!query.trim()) return memos;
    
    const lowerQuery = query.toLowerCase();
    return memos.filter(memo => 
      memo.title.toLowerCase().includes(lowerQuery) ||
      memo.content.toLowerCase().includes(lowerQuery) ||
      memo.tags.some(tag => tag.toLowerCase().includes(lowerQuery)) ||
      memo.checklist.some(item => item.text.toLowerCase().includes(lowerQuery))
    );
  };

  const sortedMemos = [...memos].sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1;
    if (!a.isPinned && b.isPinned) return 1;
    return b.updatedAt.getTime() - a.updatedAt.getTime();
  });

  return {
    memos: sortedMemos,
    addMemo,
    updateMemo,
    deleteMemo,
    togglePin,
    searchMemos,
  };
};
