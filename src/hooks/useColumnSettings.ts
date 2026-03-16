import { useState, useCallback, useEffect, useRef } from "react";

export interface ColumnDef {
	id: string;
	label: string;
	alwaysVisible?: boolean;
	defaultVisible?: boolean;
}

interface ColumnSettings {
	order: string[];
	hidden: string[];
}

function loadSettings(storageKey: string, defaults: ColumnDef[]): ColumnSettings {
	try {
		const raw = localStorage.getItem(storageKey);
		if (raw) {
			const parsed = JSON.parse(raw) as ColumnSettings;
			const validIds = new Set(defaults.map((c) => c.id));
			const order = parsed.order.filter((id) => validIds.has(id));
			const missing = defaults.filter((c) => !order.includes(c.id)).map((c) => c.id);
			return {
				order: [...order, ...missing],
				hidden: parsed.hidden.filter((id) => validIds.has(id)),
			};
		}
	} catch {
		// ignore
	}
	return {
		order: defaults.map((c) => c.id),
		hidden: defaults.filter((c) => c.defaultVisible === false).map((c) => c.id),
	};
}

export function useColumnSettings(storageKey: string, columns: ColumnDef[]) {
	const [settings, setSettings] = useState<ColumnSettings>(() =>
		loadSettings(storageKey, columns),
	);

	// Re-init when storageKey/columns change (tab switch)
	const prevKeyRef = useRef(storageKey);
	useEffect(() => {
		if (prevKeyRef.current !== storageKey) {
			prevKeyRef.current = storageKey;
			setSettings(loadSettings(storageKey, columns));
		}
	}, [storageKey, columns]);

	// Persist
	useEffect(() => {
		localStorage.setItem(storageKey, JSON.stringify(settings));
	}, [storageKey, settings]);

	const visibleColumns = settings.order.filter((id) => !settings.hidden.includes(id));

	const toggleColumn = useCallback(
		(id: string) => {
			setSettings((prev) => {
				const col = columns.find((c) => c.id === id);
				if (col?.alwaysVisible) return prev;
				const hidden = prev.hidden.includes(id)
					? prev.hidden.filter((h) => h !== id)
					: [...prev.hidden, id];
				return { ...prev, hidden };
			});
		},
		[columns],
	);

	const reorderColumns = useCallback((fromId: string, toId: string) => {
		if (fromId === toId) return;
		setSettings((prev) => {
			const order = [...prev.order];
			const fromIndex = order.indexOf(fromId);
			const toIndex = order.indexOf(toId);
			if (fromIndex === -1 || toIndex === -1) return prev;
			order.splice(fromIndex, 1);
			order.splice(toIndex, 0, fromId);
			return { ...prev, order };
		});
	}, []);

	const isHidden = useCallback(
		(id: string) => settings.hidden.includes(id),
		[settings.hidden],
	);

	const allColumns = settings.order
		.map((id) => columns.find((c) => c.id === id)!)
		.filter(Boolean);

	const setColumnOrder = useCallback((newOrder: string[]) => {
		setSettings((prev) => ({ ...prev, order: newOrder }));
	}, []);

	return { visibleColumns, allColumns, toggleColumn, reorderColumns, setColumnOrder, isHidden };
}
