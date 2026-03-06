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
	const trackColor = color === "green" ? "#00b07c" : "#f6465d";
	const glowColor =
		color === "green"
			? "rgba(0, 176, 124, 0.4)"
			: "rgba(246, 70, 93, 0.4)";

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
						"w-full h-1.5 rounded-full appearance-none cursor-pointer outline-none",
						"[&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-[#242424] [&::-webkit-slider-thumb]:cursor-pointer",
						color === "green" &&
							"[&::-webkit-slider-thumb]:bg-[#00b07c]",
						color === "red" &&
							"[&::-webkit-slider-thumb]:bg-[#f6465d]",
					)}
					style={{
						background: `linear-gradient(to right, ${trackColor} 0%, ${trackColor} ${percent}%, #2a2a2a ${percent}%, #2a2a2a 100%)`,
						boxShadow:
							percent > 0
								? `0 0 8px ${glowColor}`
								: "none",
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
									"text-xs px-1.5 py-0.5 rounded-md absolute -translate-x-1/2 transition-all duration-200 cursor-pointer",
									value === preset
										? cn(
												"font-semibold",
												color === "green"
													? "text-[#00b07c] text-glow-green"
													: "text-[#f6465d] text-glow-red",
											)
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
