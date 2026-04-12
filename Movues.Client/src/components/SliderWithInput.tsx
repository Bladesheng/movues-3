import {useEffect, useRef} from 'react';

export function SliderWithInput({
	id,
	label,
	min = 0,
	max,
	step = 1,
	value,
	onChange,
}: {
	id: string;
	label: string;
	min?: number;
	max: number;
	step?: number;
	value: number;
	onChange: (v: number) => void;
}) {
	const fieldsetRef = useRef<HTMLFieldSetElement>(null);

	const ariaLabel = `${id}-label`;

	// React can't attach `passive: false`, which is needed to prevent scroll.
	useEffect(() => {
		const el = fieldsetRef.current;
		if (!el) return;

		function onWheel(e: WheelEvent) {
			e.preventDefault();

			let newValue = value;
			newValue += e.deltaY > 0 ? -5 : 5;
			newValue = Math.min(Math.max(newValue, min), max);

			onChange(newValue);
		}

		el.addEventListener('wheel', onWheel, {passive: false});
		return () => el.removeEventListener('wheel', onWheel);
	}, [value, min, max, onChange]);

	return (
		<fieldset ref={fieldsetRef}>
			<legend id={ariaLabel}>
				<label htmlFor={id}>{label}</label>
			</legend>

			<div className="flex items-center gap-4">
				<input
					min={min}
					max={max}
					step={step}
					type="range"
					className="range"
					aria-labelledby={ariaLabel}
					value={value}
					onChange={(e) => {
						onChange(parseInt(e.currentTarget.value));
					}}
				/>
				<input
					id={id}
					type="number"
					className="input w-14 text-center"
					aria-labelledby={ariaLabel}
					value={value}
					onChange={(e) => {
						onChange(parseInt(e.currentTarget.value));
					}}
				/>
			</div>
		</fieldset>
	);
}
