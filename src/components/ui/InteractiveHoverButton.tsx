import { cn } from "@/utils/cn";
import { ArrowRight } from "lucide-react";

export function InteractiveHoverButton({
	children,
	className,
	iconClassName,
	...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { iconClassName?: string }) {
	return (
		<button
			className={cn(
				"group bg-background relative w-auto cursor-pointer overflow-hidden rounded-lg border border-(--green) p-2 px-4 text-center text-sm font-medium",
				className,
			)}
			{...props}
		>
			<div className="flex items-center justify-center gap-2">
				<div className="relative flex size-2">
					<div className="rounded-full bg-(--green) absolute size-full opacity-75 animate-ping"></div>
					<div className="bg-(--green) h-2 w-2 rounded-full transition-all duration-300 group-hover:scale-[100.8]"></div>
				</div>
				<span className="inline-block transition-all duration-300 group-hover:translate-x-8 group-hover:opacity-0">
					{children}
				</span>
			</div>
			<div className="text-white absolute top-0 z-10 flex h-full w-full  translate-x-8 items-center justify-center gap-2 opacity-0 transition-all duration-300 group-hover:-translate-x-3.75 group-hover:opacity-100">
				<span>{children}</span>
				<ArrowRight size={16} className={iconClassName} />
			</div>
		</button>
	);
}
