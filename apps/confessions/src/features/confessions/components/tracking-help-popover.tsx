import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { IconHelpCircle } from '@tabler/icons-react';
import { Popover, PopoverContent, PopoverTrigger } from '@bas/ui/components/ui/popover';

const OPEN_DELAY = 120;
const CLOSE_DELAY = 200;

export function TrackingHelpPopover() {
  const [open, setOpen] = useState(false);
  const timer = useRef<number>(undefined);
  const byHover = useRef(false);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const schedule = (next: boolean, delay: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      byHover.current = next;
      setOpen(next);
    }, delay);
  };

  const hover = (next: boolean) => (event: PointerEvent) => {
    if (event.pointerType === 'mouse') schedule(next, next ? OPEN_DELAY : CLOSE_DELAY);
  };

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        window.clearTimeout(timer.current);
        byHover.current = false;
        setOpen(next);
      }}
    >
      <PopoverTrigger asChild>
        <button
          type='button'
          className='composer-save-help'
          aria-label='Giải thích về theo dõi trạng thái'
          onPointerEnter={hover(true)}
          onPointerLeave={hover(false)}
          onClick={(event) => {
            event.preventDefault();
            window.clearTimeout(timer.current);
            // Keep open on click when already revealed by hover; toggle on touch or repeat click.
            if (open && byHover.current) byHover.current = false;
            else setOpen(!open);
          }}
        >
          <IconHelpCircle size={16} stroke={1.8} aria-hidden='true' />
        </button>
      </PopoverTrigger>
      <PopoverContent
        side='top'
        align='start'
        className='composer-save-popover'
        onPointerEnter={hover(true)}
        onPointerLeave={hover(false)}
      >
        <p>Bật lên để xem lại bài và biết khi nào bài được duyệt trong “Của tôi” nhé.</p>
      </PopoverContent>
    </Popover>
  );
}
