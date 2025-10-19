import { Memo } from '@/types/memo';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Pin, CheckSquare, Trash2 } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ko } from 'date-fns/locale';

interface MemoCardProps {
  memo: Memo;
  onClick: () => void;
  onTogglePin: () => void;
  onDelete: () => void;
}

export const MemoCard = ({ memo, onClick, onTogglePin, onDelete }: MemoCardProps) => {
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete();
  };

  const handleTogglePin = (e: React.MouseEvent) => {
    e.stopPropagation();
    onTogglePin();
  };

  const completedCount = memo.checklist.filter(item => item.completed).length;
  const hasChecklist = memo.checklist.length > 0;

  return (
    <Card 
      className="p-4 cursor-pointer transition-all hover:shadow-lg active:scale-[0.98]"
      style={{ boxShadow: 'var(--shadow-soft)' }}
      onClick={onClick}
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <h3 className="font-semibold text-lg line-clamp-1 flex-1">
          {memo.title || '제목 없음'}
        </h3>
        <div className="flex gap-1">
          <button
            onClick={handleTogglePin}
            className="p-1.5 hover:bg-secondary rounded-lg transition-colors"
            aria-label={memo.isPinned ? '고정 해제' : '고정'}
          >
            <Pin
              className={`h-4 w-4 ${
                memo.isPinned ? 'fill-primary text-primary' : 'text-muted-foreground'
              }`}
            />
          </button>
          <button
            onClick={handleDelete}
            className="p-1.5 hover:bg-destructive/10 hover:text-destructive rounded-lg transition-colors"
            aria-label="삭제"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>

      {memo.content && (
        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
          {memo.content}
        </p>
      )}

      {hasChecklist && (
        <div className="flex items-center gap-1.5 mb-3 text-sm text-muted-foreground">
          <CheckSquare className="h-4 w-4" />
          <span>
            {completedCount}/{memo.checklist.length} 완료
          </span>
        </div>
      )}

      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          {memo.tags.map(tag => (
            <Badge key={tag} variant="secondary" className="text-xs">
              #{tag}
            </Badge>
          ))}
        </div>
        <span className="text-xs text-muted-foreground whitespace-nowrap">
          {formatDistanceToNow(memo.updatedAt, { addSuffix: true, locale: ko })}
        </span>
      </div>
    </Card>
  );
};
