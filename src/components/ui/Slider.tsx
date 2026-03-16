import { cn } from "@/utils/cn";
import { useRef } from "react";

interface SliderProps {
	value: number;
	min: number;
	max: number;
	step: number;
	onChange: (value: number) => void;
	presets?: number[];
	color?: "green" | "red";
	className?: string;
}

export default function Slider({
	value,
	min,
	max,
	step,
	onChange,
	presets,
	color = "green",
	className,
}: SliderProps) {
	const trackRef = useRef<HTMLDivElement>(null);
	const percent = max > min ? ((value - min) / (max - min)) * 100 : 0;

	const handleTrackClick = (e: React.MouseEvent<HTMLDivElement>) => {
		const track = trackRef.current;
		if (!track) return;
		const rect = track.getBoundingClientRect();
		const clickPercent = (e.clientX - rect.left) / rect.width;
		const raw = min + clickPercent * (max - min);
		const decimals = (step.toString().split(".")[1] || "").length;
		const snapped = parseFloat(
			(Math.round(raw / step) * step).toFixed(decimals),
		);
		onChange(Math.max(min, Math.min(max, snapped)));
	};

	return (
		<div className={cn("pt-2 pb-8", className)}>
			{/* Track container */}
			<div
				ref={trackRef}
				className="relative h-5 flex items-center cursor-pointer"
				onClick={handleTrackClick}
			>
				{/* Background track */}
				<div className="absolute inset-x-0 h-0.5 rounded-full bg-(--border-hover)" />

				{/* Filled track */}
				<div
					className={cn(
						"absolute left-0 h-0.5 rounded-full",
						color === "green" ? "bg-(--green)" : "bg-(--red)",
					)}
					style={{ width: `${percent}%` }}
				/>

				{/* Preset dots on track */}
				{presets?.map((preset, idx) => {
					const dotPercent = max > min ? ((preset - min) / (max - min)) * 100 : 0;
					const isFilled = preset <= value;

					return (
						<button
							key={idx}
							type="button"
							onClick={(e) => {
								e.stopPropagation();
								onChange(preset);
							}}
							className={cn(
								"absolute -translate-x-1/2 rounded-full transition-all duration-150 cursor-pointer z-10",
								isFilled
									? cn(
											"size-2 border-2",
											color === "green"
												? "bg-(--green) border-(--green)"
												: "bg-(--red) border-(--red)",
										)
									: "size-2 border-2 border-(--border-hover) bg-(--bg-secondary)",
							)}
							style={{ left: `${dotPercent}%` }}
						/>
					);
				})}

				{/* Thumb — always visible at current value */}
				<div
					className={cn(
						"absolute -translate-x-1/2 size-4 rounded-full border-2 z-10 pointer-events-none",
						color === "green"
							? "bg-(--green) border-(--green) shadow-[0_0_6px_rgba(var(--green-rgb),0.4)]"
							: "bg-(--red) border-(--red) shadow-[0_0_6px_rgba(var(--red-rgb),0.4)]",
					)}
					style={{ left: `${percent}%` }}
				/>

				{/* Hidden range input for keyboard accessibility */}
				<input
					type="range"
					min={min}
					max={max}
					step={step}
					value={value}
					onChange={(e) => {
						const decimals = (step.toString().split(".")[1] || "").length;
						onChange(parseFloat(Number(e.target.value).toFixed(decimals)));
					}}
					className="absolute inset-0 w-full opacity-0 cursor-pointer z-20"
				/>
			</div>

			{/* Labels below */}
			{presets && (
				<div className="relative mt-1">
					{presets.map((preset, idx) => {
						const labelPercent = max > min ? ((preset - min) / (max - min)) * 100 : 0;
						const isActive = preset === value;

						return (
							<button
								key={idx}
								type="button"
								onClick={() => onChange(preset)}
								className={cn(
									"absolute -translate-x-1/2 text-[11px] transition-colors duration-150 cursor-pointer",
									isActive
										? cn(
												"font-semibold",
												color === "green"
													? "text-(--green) tx-glow-green"
													: "text-(--red) tx-glow-red",
											)
										: "text-(--text-secondary) hover:text-(--text-primary)",
								)}
								style={{ left: `${labelPercent}%` }}
							>
								{preset === 0 ? "0" : `${preset}x`}
							</button>
						);
					})}
				</div>
			)}
		</div>
	);
}
