import { useState } from 'react';
import { useMemos } from '@/hooks/useMemos';
import { MemoCard } from '@/components/MemoCard';
import { MemoEditor } from '@/components/MemoEditor';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus, Search } from 'lucide-react';
import { Memo } from '@/types/memo';

const Index = () => {
  const { memos, addMemo, updateMemo, deleteMemo, togglePin, searchMemos } = useMemos();
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editingMemo, setEditingMemo] = useState<Memo | undefined>();

  const displayMemos = searchQuery ? searchMemos(searchQuery) : memos;

  const handleNewMemo = () => {
    setEditingMemo(undefined);
    setIsEditing(true);
  };

  const handleEditMemo = (memo: Memo) => {
    setEditingMemo(memo);
    setIsEditing(true);
  };

  const handleSaveMemo = (memoData: Omit<Memo, 'id' | 'createdAt' | 'updatedAt'>) => {
    if (editingMemo) {
      updateMemo(editingMemo.id, memoData);
    } else {
      addMemo(memoData);
    }
    setIsEditing(false);
    setEditingMemo(undefined);
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setEditingMemo(undefined);
  };

  if (isEditing) {
    return (
      <MemoEditor
        memo={editingMemo}
        onSave={handleSaveMemo}
        onCancel={handleCancelEdit}
      />
    );
  }

  return (
    <div 
      className="min-h-screen pb-24"
      style={{ background: 'var(--gradient-bg)' }}
    >
      {/* Header */}
      <header className="sticky top-0 bg-background/80 backdrop-blur-lg border-b z-10">
        <div className="p-4 space-y-3">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-blue-500 bg-clip-text text-transparent">
            메모
          </h1>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="검색..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>
      </header>

      {/* Memos List */}
      <main className="p-4 space-y-3">
        {displayMemos.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {searchQuery ? '검색 결과가 없습니다' : '메모가 없습니다'}
            </p>
            {!searchQuery && (
              <p className="text-sm text-muted-foreground mt-2">
                하단의 + 버튼을 눌러 메모를 작성하세요
              </p>
            )}
          </div>
        ) : (
          displayMemos.map(memo => (
            <MemoCard
              key={memo.id}
              memo={memo}
              onClick={() => handleEditMemo(memo)}
              onTogglePin={() => togglePin(memo.id)}
              onDelete={() => deleteMemo(memo.id)}
            />
          ))
        )}
      </main>

      {/* FAB */}
      <Button
        size="icon"
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg"
        style={{ 
          background: 'var(--gradient-primary)',
          boxShadow: 'var(--shadow-fab)'
        }}
        onClick={handleNewMemo}
      >
        <Plus className="h-6 w-6" />
      </Button>
    </div>
  );
};

export default Index;
