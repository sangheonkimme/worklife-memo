import { useState, useEffect } from 'react';
import { Memo, ChecklistItem } from '@/types/memo';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { X, Plus, ArrowLeft, Check } from 'lucide-react';

interface MemoEditorProps {
  memo?: Memo;
  onSave: (memo: Omit<Memo, 'id' | 'createdAt' | 'updatedAt'>) => void;
  onCancel: () => void;
}

export const MemoEditor = ({ memo, onSave, onCancel }: MemoEditorProps) => {
  const [title, setTitle] = useState(memo?.title || '');
  const [content, setContent] = useState(memo?.content || '');
  const [tags, setTags] = useState<string[]>(memo?.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [checklist, setChecklist] = useState<ChecklistItem[]>(memo?.checklist || []);
  const [checklistInput, setChecklistInput] = useState('');

  const handleSave = () => {
    onSave({
      title: title.trim() || '제목 없음',
      content: content.trim(),
      tags,
      checklist,
      isPinned: memo?.isPinned || false,
    });
  };

  const handleAddTag = () => {
    const trimmed = tagInput.trim();
    if (trimmed && !tags.includes(trimmed)) {
      setTags([...tags, trimmed]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter(t => t !== tag));
  };

  const handleAddChecklistItem = () => {
    const trimmed = checklistInput.trim();
    if (trimmed) {
      setChecklist([
        ...checklist,
        { id: crypto.randomUUID(), text: trimmed, completed: false },
      ]);
      setChecklistInput('');
    }
  };

  const handleToggleChecklistItem = (id: string) => {
    setChecklist(
      checklist.map(item =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleRemoveChecklistItem = (id: string) => {
    setChecklist(checklist.filter(item => item.id !== id));
  };

  return (
    <div className="fixed inset-0 bg-background z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b">
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h2 className="font-semibold">{memo ? '메모 수정' : '새 메모'}</h2>
        <Button size="icon" onClick={handleSave}>
          <Check className="h-5 w-5" />
        </Button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <Input
          placeholder="제목"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="text-xl font-semibold border-none px-0 focus-visible:ring-0"
        />

        <Textarea
          placeholder="내용을 입력하세요..."
          value={content}
          onChange={e => setContent(e.target.value)}
          className="min-h-[200px] border-none px-0 resize-none focus-visible:ring-0"
        />

        {/* Tags */}
        <div className="space-y-2">
          <label className="text-sm font-medium">태그</label>
          <div className="flex flex-wrap gap-2 mb-2">
            {tags.map(tag => (
              <Badge key={tag} variant="secondary" className="gap-1">
                #{tag}
                <button
                  onClick={() => handleRemoveTag(tag)}
                  className="hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="태그 추가"
              value={tagInput}
              onChange={e => setTagInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddTag()}
            />
            <Button onClick={handleAddTag} size="icon" variant="secondary">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Checklist */}
        <div className="space-y-2">
          <label className="text-sm font-medium">체크리스트</label>
          <div className="space-y-2 mb-2">
            {checklist.map(item => (
              <div key={item.id} className="flex items-center gap-2">
                <Checkbox
                  checked={item.completed}
                  onCheckedChange={() => handleToggleChecklistItem(item.id)}
                />
                <span className={item.completed ? 'line-through text-muted-foreground' : ''}>
                  {item.text}
                </span>
                <button
                  onClick={() => handleRemoveChecklistItem(item.id)}
                  className="ml-auto text-muted-foreground hover:text-destructive"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <Input
              placeholder="항목 추가"
              value={checklistInput}
              onChange={e => setChecklistInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleAddChecklistItem()}
            />
            <Button onClick={handleAddChecklistItem} size="icon" variant="secondary">
              <Plus className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
