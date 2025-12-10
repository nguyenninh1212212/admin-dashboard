import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "./ui/dialog";

interface AppDialogProps {
  open: boolean;
  title?: string;
  onClose: () => void;
  children?: React.ReactNode;
  footer?: React.ReactNode;
}

export default function AppDialog({
  open,
  title = "Dialog",
  onClose,
  children,
  footer,
}: AppDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#0B1220] text-white flex flex-col rounded-2xl border border-gray-800/50 shadow-lg w-full max-w-lg p-6 space-y-6">
        <DialogHeader>
          <DialogTitle>
            <p className="text-2xl">{title}</p>
          </DialogTitle>
        </DialogHeader>

        <div className="py-2 bg-[#0B1220] ">{children}</div>

        {footer && <DialogFooter>{footer}</DialogFooter>}
      </DialogContent>
    </Dialog>
  );
}
