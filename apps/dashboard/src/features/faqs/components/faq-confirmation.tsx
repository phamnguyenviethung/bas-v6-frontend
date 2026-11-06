import { Button } from '@bas/ui/components/ui/button';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction
} from '@bas/ui/components/ui/alert-dialog';
type Props = {
  open: boolean;
  title: string;
  description: string;
  action: string;
  onConfirm: () => void;
  onCancel: () => void;
  disabled?: boolean;
};
export function FaqConfirmation({ open, title, description, action, onConfirm, onCancel, disabled }: Props) {
  return (
    <AlertDialog
      open={open}
      onOpenChange={(next) => {
        if (!next) onCancel();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{title}</AlertDialogTitle>
          <AlertDialogDescription>{description}</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button variant='outline' onClick={onCancel}>
              Quay lại
            </Button>
          </AlertDialogCancel>
          <AlertDialogAction asChild>
            <Button disabled={disabled} onClick={onConfirm}>
              {action}
            </Button>
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
