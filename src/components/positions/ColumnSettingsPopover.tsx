import { SlidersHorizontal, GripVertical, Check } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { createPortal } from "react-dom";
import { Reorder, useDragControls } from "framer-motion";
import { cn } from "@/utils/cn";
import type { ColumnDef } from "@/hooks/useColumnSettings";

interface ColumnSettingsPopoverProps {
	columns: ColumnDef[];
	isHidden: (id: string) => boolean;
	onToggle: (id: string) => void;
	onReorder: (newOrder: string[]) => void;
}

function ReorderItem({
	col,
	hidden,
	alwaysVisible,
	onToggle,
}: {
	col: ColumnDef;
	hidden: boolean;
	alwaysVisible: boolean;
	onToggle: (id: string) => void;
}) {
	const controls = useDragControls();

	return (
		<Reorder.Item
			value={col.id}
			dragListener={false}
			dragControls={controls}
			className={cn(
				"relative flex items-center gap-2.5 px-2 py-1.5 rounded-lg select-none",
				"hover:bg-(--bg-secondary)",
			)}
			whileDrag={{
				scale: 1.02,
				boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
				backgroundColor: "var(--bg-secondary)",
				zIndex: 50,
			}}
			transition={{ duration: 0.15 }}
		>
			<span
				onPointerDown={(e) => controls.start(e)}
				className="text-(--text-secondary) hover:text-(--text-primary) cursor-grab active:cursor-grabbing shrink-0 p-0.5 rounded hover:bg-(--bg-tertiary) transition-colors touch-none"
			>
				<GripVertical size={14} />
			</span>
			<button
				type="button"
				onClick={() => {
					if (!alwaysVisible) onToggle(col.id);
				}}
				className={cn(
					"flex items-center gap-2.5 flex-1 min-w-0",
					alwaysVisible && "cursor-not-allowed",
				)}
			>
				<div
					className={cn(
						"w-4 h-4 rounded-sm border-[1.5px] flex items-center justify-center shrink-0 transition-colors",
						hidden
							? "border-(--text-secondary)/40 bg-transparent"
							: "border-(--accent) bg-(--accent)",
						alwaysVisible && "opacity-40",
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
		</Reorder.Item>
	);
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
	const [pos, setPos] = useState<{
		top?: number;
		bottom?: number;
		right: number;
	}>({
		right: -9999,
	});

	// Keep a local order synced with columns prop
	const [order, setOrder] = useState(() => columns.map((c) => c.id));
	useEffect(() => {
		setOrder(columns.map((c) => c.id));
	}, [columns]);

	const handleReorder = useCallback(
		(newOrder: string[]) => {
			setOrder(newOrder);
			onReorder(newOrder);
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
			setPos({
				bottom: window.innerHeight - rect.top + gap,
				top: undefined,
				right,
			});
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

	const colMap = new Map(columns.map((c) => [c.id, c]));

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
						<Reorder.Group
							axis="y"
							values={order}
							onReorder={handleReorder}
							className="flex flex-col gap-0.5 px-1"
							layoutScroll
						>
							{order.map((id) => {
								const col = colMap.get(id);
								if (!col) return null;
								return (
									<ReorderItem
										key={col.id}
										col={col}
										hidden={isHidden(col.id)}
										alwaysVisible={!!col.alwaysVisible}
										onToggle={onToggle}
									/>
								);
							})}
						</Reorder.Group>
					</div>,
					document.body,
				)}
		</>
	);
}
