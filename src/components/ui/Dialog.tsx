import * as RadixDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

export const Dialog = RadixDialog.Root;
export const DialogTrigger = RadixDialog.Trigger;
export const DialogClose = RadixDialog.Close;

interface DialogContentProps {
	children: ReactNode;
	className?: string;
	title?: string;
	description?: string;
	disableClose?: boolean;
}

export function DialogContent({
	children,
	className,
	title,
	description,
	disableClose = false,
}: DialogContentProps) {
	const preventClose = (e: Event) => {
		if (disableClose) e.preventDefault();
	};

	return (
		<RadixDialog.Portal>
			<RadixDialog.Overlay className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
			<RadixDialog.Content
				className={cn(
					"fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2",
					"w-full max-w-md rounded-2xl border border-(--border) bg-(--bg-secondary)",
					"shadow-[0_0_40px_rgba(0,0,0,0.5),0_0_20px_rgba(0,176,124,0.08)]",
				"border-[rgba(0,176,124,0.15)]",
					"p-6 focus:outline-none",
					"data-[state=open]:animate-in data-[state=closed]:animate-out",
					"data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
					"data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95",
					"data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%]",
					"data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%]",
					className,
				)}
				onPointerDownOutside={preventClose}
				onEscapeKeyDown={preventClose}
			>
				{title && (
					<RadixDialog.Title className="text-base font-semibold text-(--text-primary) mb-1">
						{title}
					</RadixDialog.Title>
				)}
				{description && (
					<RadixDialog.Description className="text-sm text-(--text-secondary) mb-4">
						{description}
					</RadixDialog.Description>
				)}
				{children}
				<RadixDialog.Close
					className={cn(
						"absolute right-4 top-4 rounded-lg p-1 text-(--text-secondary) transition-all focus:outline-none",
						disableClose
							? "opacity-30 cursor-not-allowed pointer-events-none"
							: "hover:text-(--text-primary) hover:bg-(--bg-tertiary)",
					)}
					disabled={disableClose}
				>
					<X size={16} />
					<span className="sr-only">Close</span>
				</RadixDialog.Close>
			</RadixDialog.Content>
		</RadixDialog.Portal>
	);
}
