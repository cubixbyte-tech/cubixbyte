import React, { useState, useRef, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, Check } from 'lucide-react';
import * as Flags from 'country-flag-icons/react/3x2';
import { cn } from '@/lib/utils';
import { FormField } from '@/components/ui/FormField';

export interface SelectOption {
	value: string | number;
	label: string;
	icon?: React.ReactNode;
	flag?: React.ReactNode;
	code?: string;
}

export interface SelectProps {
	label?: string;
	options: SelectOption[];
	placeholder?: string;
	value?: string | number;
	onChange?: (e: { target: { value: string | number } }) => void;
	containerClassName?: string;
	contentClassName?: string;
	labelBg?: string;
	error?: string;
	helperText?: string;
	required?: boolean;
	disabled?: boolean;
	size?: 'sm' | 'md';
	rounded?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
	variant?: 'default' | 'borderless';
	id?: string;
	triggerClassName?: string;
	className?: string;
}

const Select = React.forwardRef<HTMLDivElement, SelectProps>(
	(
		{
			label,
			options,
			placeholder = 'Select...',
			value,
			onChange,
			containerClassName,
			contentClassName,
			labelBg,
			error,
			helperText,
			required,
			disabled = false,
			size = 'md',
			rounded = 'md',
			variant = 'default',
			id,
			triggerClassName,
			className,
		},
		ref,
	) => {
		const [isOpen, setIsOpen] = useState(false);
		const [coords, setCoords] = useState({ top: 0, left: 0, width: 0 });
		const [openUpwards, setOpenUpwards] = useState(false);
		const containerRef = useRef<HTMLDivElement>(null);
		const triggerRef = useRef<HTMLDivElement>(null);

		const updateCoords = () => {
			if (triggerRef.current) {
				const rect = triggerRef.current.getBoundingClientRect();
				const menuMaxHeight = 240;
				const spaceBelow = window.innerHeight - rect.bottom;
				const spaceAbove = rect.top;

				const shouldOpenUpwards =
					spaceBelow < menuMaxHeight && spaceAbove > spaceBelow;
				setOpenUpwards(shouldOpenUpwards);

				setCoords({
					top: shouldOpenUpwards
						? rect.top + window.scrollY
						: rect.bottom + window.scrollY,
					left: rect.left + window.scrollX,
					width: rect.width,
				});
			}
		};

		useLayoutEffect(() => {
			if (isOpen) {
				updateCoords();
				const handleClickOutside = (event: MouseEvent) => {
					if (
						containerRef.current &&
						!containerRef.current.contains(event.target as Node) &&
						!(event.target as HTMLElement).closest('.select-field-portal')
					) {
						setIsOpen(false);
					}
				};
				window.addEventListener('resize', updateCoords);
				window.addEventListener('scroll', updateCoords, true);
				document.addEventListener('mousedown', handleClickOutside);
				return () => {
					window.removeEventListener('resize', updateCoords);
					window.removeEventListener('scroll', updateCoords, true);
					document.removeEventListener('mousedown', handleClickOutside);
				};
			}
		}, [isOpen]);

		const renderFlag = (option: SelectOption) => {
			if (!option) return null;
			if (option.icon) return option.icon;
			if (option.code) {
				const Flag = (Flags as any)[option.code.toUpperCase()];
				if (Flag) return <Flag className='w-5 h-3.5 object-cover rounded-sm' />;
			}
			if (option.flag) {
				if (typeof option.flag === 'string' && option.flag.startsWith('http')) {
					return (
						<img
							src={option.flag}
							className='w-5 h-3.5 object-cover rounded-sm'
							alt={String(option.label)}
						/>
					);
				}
				return option.flag;
			}
			return null;
		};

		const selectedOption = options.find(
			(opt) => String(opt.value) === String(value),
		);
		const isPlaceholder = !selectedOption;
		const hasValue = !isPlaceholder;

		const handleSelect = (val: string | number) => {
			onChange?.({ target: { value: val } });
			setIsOpen(false);
		};

		const DropdownPortal = (
			<div
				className={cn(
					'select-field-portal absolute z-[9999] bg-white border border-slate-200 rounded-lg shadow-[0_10px_40px_rgba(0,0,0,0.12)] overflow-hidden max-h-60 overflow-y-auto thin-scrollbar',
					!isOpen
						? 'opacity-0 invisible'
						: 'opacity-100 visible animate-in fade-in',
					openUpwards
						? 'mt-[-4px] slide-in-from-bottom-2'
						: 'mt-1 slide-in-from-top-2',
				)}
				style={{
					top: coords.top,
					left: coords.left,
					width: Math.max(coords.width, 80),
					transform: openUpwards ? 'translateY(-100%)' : 'none',
				}}>
				<div className='py-1.5'>
					{options.length === 0 ? (
						<div className='px-4 py-3 text-sm text-slate-400 italic text-center'>
							No options available
						</div>
					) : (
						options.map((option) => {
							const isSelected = String(option.value) === String(value);
							return (
								<button
									key={option.value}
									type='button'
									className={cn(
										'w-full text-left px-4 py-2.5 text-[13px] font-medium transition-all flex items-center justify-between gap-2 group',
										isSelected
											? 'bg-blue-50/50 text-blue-600'
											: 'text-slate-600 hover:bg-slate-50 hover:text-slate-900',
									)}
									onClick={() => handleSelect(option.value)}>
									<div className='flex items-center gap-2 truncate'>
										{renderFlag(option) && (
											<span className='flex-shrink-0 flex items-center'>
												{renderFlag(option)}
											</span>
										)}
										<span className='truncate'>{option.label}</span>
									</div>
									{isSelected && <Check className='h-4 w-4 shrink-0' />}
								</button>
							);
						})
					)}
				</div>
			</div>
		);

		return (
			<div
				ref={containerRef}
				className={cn('w-full relative', containerClassName)}>
				<FormField
					label={label || ''}
					required={required}
					error={error}
					helperText={helperText}
					className={containerClassName}
					labelBg={labelBg}
					hasValue={hasValue || isOpen}
					rounded={rounded}
					variant={variant}
					contentClassName={cn(
						'p-0 flex items-center cursor-pointer group transition-all',
						size === 'sm' ? 'h-8' : 'h-10',
						isOpen && !error && 'border-blue-600 ring-0',
						contentClassName,
					)}>
					<div
						ref={(node) => {
							if (typeof ref === 'function') ref(node);
							else if (ref) (ref as any).current = node;
							(triggerRef as any).current = node;
						}}
						id={id}
						tabIndex={disabled ? -1 : 0}
						className={cn(
							'flex flex-1 items-center justify-between h-full px-4 outline-none select-none',
							disabled && 'cursor-not-allowed opacity-50',
							triggerClassName,
							className,
						)}
						onClick={() => {
							if (!disabled) {
								if (!isOpen) updateCoords();
								setIsOpen(!isOpen);
							}
						}}
						onKeyDown={(e) => {
							if (e.key === 'Enter' || e.key === ' ') {
								e.preventDefault();
								if (!disabled) {
									if (!isOpen) updateCoords();
									setIsOpen(!isOpen);
								}
							}
						}}>
						<span
							className={cn(
								'text-[13px] font-medium truncate',
								isPlaceholder ? 'text-slate-400' : 'text-slate-700',
								isPlaceholder && !isOpen && label && 'invisible',
								className,
							)}>
							{selectedOption ? (
								<div className='flex items-center gap-2 truncate'>
									{renderFlag(selectedOption) && (
										<span className='flex-shrink-0 flex items-center'>
											{renderFlag(selectedOption)}
										</span>
									)}
									<span>{selectedOption.label}</span>
								</div>
							) : (
								placeholder
							)}
						</span>
						<ChevronDown
							className={cn(
								'h-4 w-4 text-slate-400 shrink-0 transition-transform duration-300',
								isOpen && 'rotate-180',
								size === 'sm' && 'scale-90',
							)}
						/>
					</div>
				</FormField>
				{isOpen && createPortal(DropdownPortal, document.body)}
			</div>
		);
	},
);

Select.displayName = 'Select';

export { Select };
