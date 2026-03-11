import { SlidersHorizontal, GripVertical, Check } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/utils/cn";
import type { ColumnDef } from "@/hooks/useColumnSettings";

interface ColumnSettingsPopoverProps {
	columns: ColumnDef[];
	isHidden: (id: string) => boolean;
	onToggle: (id: string) => void;
	onReorder: (fromId: string, toId: string) => void;
}

export default function ColumnSettingsPopover({
	columns,
	isHidden,
	onToggle,
	onReorder,
}: ColumnSettingsPopoverProps) {
	const [open, setOpen] = useState(false);
	const buttonRef = useRef<HTMLButtonElement>(null);
	const panelRef = useRef<HTMLDivElement>(null);
	const [pos, setPos] = useState<{ top?: number; bottom?: number; right: number }>({
		right: -9999,
	});

	// Mouse-based drag
	const [dragId, setDragId] = useState<string | null>(null);
	const [overId, setOverId] = useState<string | null>(null);
	const [overSide, setOverSide] = useState<"top" | "bottom" | null>(null);
	const draggingRef = useRef<string | null>(null);
	const overRef = useRef<string | null>(null);
	const rowRefs = useRef<Map<string, HTMLDivElement>>(new Map());

	const handleGripMouseDown = useCallback(
		(colId: string) => (e: React.MouseEvent) => {
			e.preventDefault();
			draggingRef.current = colId;
			setDragId(colId);

			// Global grabbing cursor
			document.body.style.cursor = "grabbing";
			document.body.style.userSelect = "none";

			const handleMouseMove = (ev: MouseEvent) => {
				let found = false;
				for (const [id, el] of rowRefs.current) {
					if (!el || id === draggingRef.current) continue;
					const rect = el.getBoundingClientRect();
					if (ev.clientY >= rect.top && ev.clientY <= rect.bottom) {
						const mid = rect.top + rect.height / 2;
						const side = ev.clientY < mid ? "top" : "bottom";
						overRef.current = id;
						setOverId(id);
						setOverSide(side);
						found = true;
						break;
					}
				}
				if (!found) {
					overRef.current = null;
					setOverId(null);
					setOverSide(null);
				}
			};

			const handleMouseUp = () => {
				document.removeEventListener("mousemove", handleMouseMove);
				document.removeEventListener("mouseup", handleMouseUp);
				document.body.style.cursor = "";
				document.body.style.userSelect = "";

				const fromId = draggingRef.current;
				const toId = overRef.current;
				draggingRef.current = null;
				overRef.current = null;
				setDragId(null);
				setOverId(null);
				setOverSide(null);

				if (fromId && toId && fromId !== toId) {
					onReorder(fromId, toId);
				}
			};

			document.addEventListener("mousemove", handleMouseMove);
			document.addEventListener("mouseup", handleMouseUp);
		},
		[onReorder],
	);

	const updatePosition = useCallback(() => {
		if (!buttonRef.current) return;
		const rect = buttonRef.current.getBoundingClientRect();
		const panelHeight = panelRef.current?.offsetHeight ?? 320;
		const gap = 6;
		const spaceAbove = rect.top - gap;
		const spaceBelow = window.innerHeight - rect.bottom - gap;
		const right = window.innerWidth - rect.right;

		if (spaceBelow >= panelHeight || spaceBelow >= spaceAbove) {
			setPos({ top: rect.bottom + gap, bottom: undefined, right });
		} else {
			setPos({ bottom: window.innerHeight - rect.top + gap, top: undefined, right });
		}
	}, []);

	useEffect(() => {
		if (!open) return;
		updatePosition();

		const handleClickOutside = (e: MouseEvent) => {
			if (
				buttonRef.current?.contains(e.target as Node) ||
				panelRef.current?.contains(e.target as Node)
			)
				return;
			setOpen(false);
		};

		document.addEventListener("mousedown", handleClickOutside);
		window.addEventListener("scroll", updatePosition, true);
		window.addEventListener("resize", updatePosition);
		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			window.removeEventListener("scroll", updatePosition, true);
			window.removeEventListener("resize", updatePosition);
		};
	}, [open, updatePosition]);

	return (
		<>
			<button
				ref={buttonRef}
				type="button"
				onClick={() => setOpen((v) => !v)}
				className={cn(
					"flex items-center justify-center w-8 h-8 rounded-lg transition-colors shrink-0",
					open
						? "bg-(--bg-tertiary) text-(--text-primary)"
						: "text-(--text-secondary) hover:text-(--text-primary) hover:bg-(--bg-tertiary)",
				)}
				title="Column settings"
			>
				<SlidersHorizontal size={15} />
			</button>

			{open &&
				createPortal(
					<div
						ref={panelRef}
						style={{ top: pos.top, bottom: pos.bottom, right: pos.right }}
						className="fixed z-9999 w-60 max-h-80 overflow-y-auto rounded-xl border border-(--border) bg-(--bg-primary) shadow-[0_8px_40px_rgba(0,0,0,0.35)] py-2"
					>
						<div className="px-3 pb-2 mb-1 border-b border-(--border)">
							<span className="text-xs font-semibold text-(--text-secondary) uppercase tracking-wider">
								Columns
							</span>
						</div>
						<div className="flex flex-col gap-0.5 px-1">
							{columns.map((col) => {
								const hidden = isHidden(col.id);
								const isDragging = dragId === col.id;
								const isOver = overId === col.id;

								return (
									<div
										key={col.id}
										ref={(el) => {
											if (el) rowRefs.current.set(col.id, el);
											else rowRefs.current.delete(col.id);
										}}
										className={cn(
											"relative flex items-center gap-2.5 px-2 py-1.5 rounded-lg select-none",
											isDragging && "opacity-20",
											!isDragging && !isOver && "hover:bg-(--bg-secondary)",
											isOver && "bg-(--bg-secondary)",
										)}
									>
										{/* Drop indicator line */}
										{isOver && overSide === "top" && (
											<div className="absolute left-2 right-2 top-0 h-0.5 rounded-full bg-(--accent)" />
										)}
										{isOver && overSide === "bottom" && (
											<div className="absolute left-2 right-2 bottom-0 h-0.5 rounded-full bg-(--accent)" />
										)}
										<span
											onMouseDown={handleGripMouseDown(col.id)}
											className="text-(--text-secondary) hover:text-(--text-primary) cursor-grab active:cursor-grabbing shrink-0 p-0.5 rounded hover:bg-(--bg-tertiary) transition-colors"
										>
											<GripVertical size={14} />
										</span>
										<button
											type="button"
											onClick={() => {
												if (!col.alwaysVisible) onToggle(col.id);
											}}
											className={cn(
												"flex items-center gap-2.5 flex-1 min-w-0",
												col.alwaysVisible && "cursor-not-allowed",
											)}
										>
											<div
												className={cn(
													"w-4 h-4 rounded-sm border-[1.5px] flex items-center justify-center shrink-0 transition-colors",
													hidden
														? "border-(--text-secondary)/40 bg-transparent"
														: "border-(--accent) bg-(--accent)",
													col.alwaysVisible && "opacity-40",
												)}
											>
												{!hidden && (
													<Check size={11} strokeWidth={3} className="text-white" />
												)}
											</div>
											<span
												className={cn(
													"text-[13px] truncate",
													hidden ? "text-(--text-secondary)" : "text-(--text-primary)",
												)}
											>
												{col.label}
											</span>
										</button>
									</div>
								);
							})}
						</div>
					</div>,
					document.body,
				)}
		</>
	);
}
