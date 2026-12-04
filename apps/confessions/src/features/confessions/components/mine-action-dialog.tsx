import type { ComponentType } from 'react';
import { IconLoader2 } from '@tabler/icons-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger
} from '@bas/ui/components/ui/alert-dialog';
import { Button } from '@bas/ui/components/ui/button';
import type { MineConfessionActionModel } from '../hooks/use-mine-confession-action';

export type MineActionCopy = {
  icon: ComponentType<{ 'aria-hidden'?: boolean | 'true'; className?: string }>;
  triggerLabel: string;
  title: string;
  description: string;
  confirmLabel: string;
  pendingLabel: string;
  dismissLabel: string;
  tone: 'danger' | 'neutral';
};

export function MineActionDialog({ copy, model }: { copy: MineActionCopy; model: MineConfessionActionModel }) {
  const Icon = copy.icon;
  return (
    <AlertDialog open={model.open} onOpenChange={model.onOpenChange}>
      <AlertDialogTrigger asChild>
        <Button variant={copy.tone === 'danger' ? 'outline' : 'ghost'} className='mine-action' data-tone={copy.tone}>
          <Icon data-icon='inline-start' aria-hidden='true' />
          {copy.triggerLabel}
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia className='mine-action-media' data-tone={copy.tone}>
            <Icon aria-hidden='true' />
          </AlertDialogMedia>
          <AlertDialogTitle>{copy.title}</AlertDialogTitle>
          <AlertDialogDescription>{copy.description}</AlertDialogDescription>
        </AlertDialogHeader>
        {model.errorMessage && (
          <p className='mine-action-error' role='alert'>
            {model.errorMessage}
          </p>
        )}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={model.pending}>{copy.dismissLabel}</AlertDialogCancel>
          <AlertDialogAction
            variant='destructive'
            disabled={model.pending}
            aria-busy={model.pending}
            onClick={(event) => {
              event.preventDefault();
              model.confirm();
            }}
          >
            {model.pending ? (
              <>
                <IconLoader2 data-icon='inline-start' className='loading-icon' aria-hidden='true' />
                {copy.pendingLabel}
              </>
            ) : (
              copy.confirmLabel
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
