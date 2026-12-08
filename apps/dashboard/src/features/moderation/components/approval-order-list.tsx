import { IconArrowDown, IconArrowUp, IconGripVertical } from '@tabler/icons-react';
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type UniqueIdentifier
} from '@dnd-kit/core';
import { restrictToParentElement, restrictToVerticalAxis } from '@dnd-kit/modifiers';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Button } from '@bas/ui/components/ui/button';
import type { ApprovalDialogModel } from '../types';

type Entry = ApprovalDialogModel['entries'][number];
type ApprovalOrderListProps = {
  entries: Entry[];
  disabled: boolean;
  move: ApprovalDialogModel['move'];
};

const modifiers = [restrictToVerticalAxis, restrictToParentElement];

export function ApprovalOrderList({ entries, disabled, move }: ApprovalOrderListProps) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 4 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );
  const ids = entries.map((entry) => entry.id);
  const label = (id: UniqueIdentifier) => {
    const index = ids.indexOf(String(id));
    return index < 0 ? 'bài' : `bài #${entries[index]!.number}`;
  };
  const position = (id?: UniqueIdentifier) => (id === undefined ? 0 : ids.indexOf(String(id)) + 1);
  const announcements: Announcements = {
    onDragStart: ({ active }) => `Đã nhấc ${label(active.id)}, vị trí ${position(active.id)} trên ${ids.length}.`,
    onDragOver: ({ active, over }) =>
      over ? `${label(active.id)} đang ở vị trí ${position(over.id)} trên ${ids.length}.` : undefined,
    onDragEnd: ({ active, over }) =>
      over ? `Đã chuyển ${label(active.id)} tới vị trí ${position(over.id)}.` : `Đã thả ${label(active.id)}.`,
    onDragCancel: ({ active }) => `Đã huỷ di chuyển ${label(active.id)}.`
  };
  const onDragEnd = ({ active, over }: DragEndEvent) => {
    if (!over || active.id === over.id) return;
    move(String(active.id), ids.indexOf(String(over.id)));
  };

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      modifiers={modifiers}
      onDragEnd={onDragEnd}
      accessibility={{
        announcements,
        screenReaderInstructions: {
          draggable:
            'Nhấn Space hoặc Enter để nhấc bài. Dùng phím mũi tên lên/xuống để di chuyển, Space để thả, Esc để huỷ.'
        }
      }}
    >
      <SortableContext items={ids} strategy={verticalListSortingStrategy} disabled={disabled}>
        <ol className='approval-order-list' aria-label='Thứ tự đăng'>
          {entries.map((entry, index) => (
            <SortableRow
              key={entry.id}
              entry={entry}
              first={index === 0}
              last={index === entries.length - 1}
              disabled={disabled}
              moveBy={(step) => move(entry.id, index + step)}
            />
          ))}
        </ol>
      </SortableContext>
    </DndContext>
  );
}

function SortableRow({
  entry,
  first,
  last,
  disabled,
  moveBy
}: {
  entry: Entry;
  first: boolean;
  last: boolean;
  disabled: boolean;
  moveBy: (step: -1 | 1) => void;
}) {
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id: entry.id
  });
  return (
    <li
      ref={setNodeRef}
      className='approval-order-row'
      data-dragging={isDragging || undefined}
      style={{ transform: CSS.Translate.toString(transform), transition }}
    >
      <button
        type='button'
        ref={setActivatorNodeRef}
        className='approval-order-handle'
        disabled={disabled}
        aria-label={`Kéo để đổi vị trí bài #${entry.number}`}
        {...attributes}
        {...listeners}
      >
        <IconGripVertical aria-hidden='true' />
      </button>
      <div className='approval-order-body'>
        <p className='approval-order-meta'>
          <span className='approval-order-number'>#{entry.number}</span>
          <span>{entry.timeString}</span>
        </p>
        <p className='approval-order-excerpt'>{entry.content}</p>
      </div>
      <div className='approval-order-actions'>
        <Button
          variant='ghost'
          size='icon'
          disabled={disabled || first}
          onClick={() => moveBy(-1)}
          aria-label={`Chuyển bài #${entry.number} lên`}
        >
          <IconArrowUp aria-hidden='true' />
        </Button>
        <Button
          variant='ghost'
          size='icon'
          disabled={disabled || last}
          onClick={() => moveBy(1)}
          aria-label={`Chuyển bài #${entry.number} xuống`}
        >
          <IconArrowDown aria-hidden='true' />
        </Button>
      </div>
    </li>
  );
}
