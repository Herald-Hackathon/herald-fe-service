import { cn } from "@/utils/cn";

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
	const percent = ((value - min) / (max - min)) * 100;
	const trackColor = color === "green" ? "var(--green)" : "var(--red)";

	return (
		<div className={cn("space-y-2 mb-11", className)}>
			<div className="relative">
				<input
					type="range"
					min={min}
					max={max}
					step={step}
					value={value}
					onChange={(e) => onChange(Number(e.target.value))}
					className={cn(
						"w-full h-2.5 rounded-full appearance-none cursor-pointer outline-none [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:bg-(--bg-tertiary) [&::-webkit-slider-thumb]:border-4 [&::-webkit-slider-thumb]:border-(--green)",
						color === "red" && "[&::-webkit-slider-thumb]:border-(--red)",
					)}
					style={{
						background: `linear-gradient(to right, ${trackColor} 0%, ${trackColor} ${percent}%, var(--border) ${percent}%, var(--border) 100%)`,
					}}
				/>
			</div>

			{presets && (
				<div className="px-2.5">
					<div className="w-full relative">
						{presets.map((preset, idx) => (
							<button
								key={idx}
								type="button"
								onClick={() => onChange(preset)}
								className={cn(
									"text-xs px-1 py-0.5 rounded absolute -translate-x-1/2 transition-colors cursor-pointer ",
									value === preset
										? "text-(--text-primary)"
										: "text-(--text-secondary) hover:text-(--text-primary)",
								)}
								style={{
									left: `${((preset - min) / (max - min)) * 100}%`,
								}}
							>
								{preset === 0 ? "0" : `${preset}x`}
							</button>
						))}
					</div>
				</div>
			)}
		</div>
	);
}
