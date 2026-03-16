import { GripVertical } from "lucide-react";

export default function DragHandle() {
	return (
		<div className="drag-handle absolute top-0 right-0 z-30 cursor-grab active:cursor-grabbing p-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
			<GripVertical className="size-4 text-(--text-secondary)" />
		</div>
	);
}
