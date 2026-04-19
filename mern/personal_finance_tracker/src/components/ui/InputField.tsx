import * as React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { cn } from '@/lib/utils';

// ─────────────────────────────────────────────
// Base Input (raw, no label wrapper)
// Use this when you need a plain <input> element
// with the project's standard styling.
// ─────────────────────────────────────────────
export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

const Input = React.forwardRef<HTMLInputElement, InputProps>(
	({ className, type, onFocus, onBlur, ...props }, ref) => {
		const [showPassword, setShowPassword] = React.useState(false);
		const [isFocused, setIsFocused] = React.useState(false);
		const isPasswordType = type === 'password';

		const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
			setIsFocused(true);
			onFocus?.(event);
		};

		const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
			setIsFocused(false);
			onBlur?.(event);
		};

		return (
			<div className='relative w-full'>
				<fieldset
					aria-hidden='true'
					className={cn(
						'pointer-events-none absolute inset-x-0 -top-1.5 -bottom-1.5 m-0 rounded-md border transition-all duration-300',
						isFocused ? 'border-blue-600' : 'border-slate-300',
					)}
				/>
				<div className='flex h-10 items-center px-3 transition-all duration-300'>
					<input
						type={isPasswordType && showPassword ? 'text' : type}
						className={cn(
							'flex-1 min-w-0 bg-transparent py-2 text-[13px] text-slate-700 placeholder:text-slate-300 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
							isPasswordType && 'pr-1',
							className,
						)}
						onFocus={handleFocus}
						onBlur={handleBlur}
						ref={ref}
						{...props}
					/>
					{isPasswordType && (
						<button
							type='button'
							className='shrink-0 text-slate-400 transition-colors hover:text-slate-600 focus:outline-none'
							onClick={() => setShowPassword((v) => !v)}
							tabIndex={-1}>
							{showPassword ? (
								<Eye className='h-4 w-4' />
							) : (
								<EyeOff className='h-4 w-4' />
							)}
							<span className='sr-only'>Toggle password visibility</span>
						</button>
					)}
				</div>
			</div>
		);
	},
);
Input.displayName = 'Input';

// ─────────────────────────────────────────────
// LabeledInput — the global form input component
//
// Props:
//   label          — floating label text (required)
//   required       — shows a red asterisk
//   error          — error message shown below; turns border/label red
//   helperText     — faint hint text below the field (hidden when error is set)
//   leftIcon       — icon rendered on the left inside the field
//   rightIcon      — icon rendered on the right inside the field
//                    (appears before the password-toggle eye icon)
//   containerClassName — className forwarded to the FormField wrapper
//   labelBg        — bg colour of the floating label chip (default: bg-white)
//   ...rest        — all standard <input> HTML attributes
// ─────────────────────────────────────────────
interface LabeledInputProps extends InputProps {
	label: string;
	required?: boolean;
	error?: string;
	helperText?: string;
	leftIcon?: React.ReactNode;
	rightIcon?: React.ReactNode;
	containerClassName?: string;
	labelBg?: string;
}

const LabeledInput = React.forwardRef<HTMLInputElement, LabeledInputProps>(
	(
		{
			label,
			required,
			error,
			helperText,
			leftIcon,
			rightIcon,
			containerClassName,
			className,
			labelBg,
			type,
			id,
			value,
			defaultValue,
			onFocus,
			onBlur,
			onChange,
			...props
		},
		ref,
	) => {
		const [showPassword, setShowPassword] = React.useState(false);
		const isPasswordType = type === 'password';
		const generatedId = React.useId();
		const inputId = id ?? generatedId;
		const initialValue = value ?? defaultValue;
		const [isFocused, setIsFocused] = React.useState(false);
		const [hasValue, setHasValue] = React.useState(
			() =>
				initialValue !== undefined && String(initialValue).trim().length > 0,
		);
		const hasError = Boolean(error);

		React.useEffect(() => {
			if (value !== undefined) {
				setHasValue(String(value).trim().length > 0);
			}
		}, [value]);

		const handleFocus = (event: React.FocusEvent<HTMLInputElement>) => {
			setIsFocused(true);
			onFocus?.(event);
		};

		const handleBlur = (event: React.FocusEvent<HTMLInputElement>) => {
			setIsFocused(false);
			onBlur?.(event);
		};

		const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
			if (value === undefined) {
				setHasValue(event.target.value.trim().length > 0);
			}
			onChange?.(event);
		};

		const isFloating =
			isFocused ||
			hasValue ||
			['date', 'time', 'datetime-local', 'month', 'week'].includes(type || '');

		return (
			<div className={cn('w-full', containerClassName)}>
				<div className='relative'>
					<label
						htmlFor={inputId}
						className={cn(
							'pointer-events-none absolute z-10 px-2 font-[Manrope] font-semibold transition-all duration-300',
							leftIcon && !isFloating ? 'left-8' : 'left-2',
							isFloating
								? '-top-1.5 -translate-y-1/2 text-[11px]'
								: 'top-1/2 -translate-y-1/2 text-[13px]',
							hasError
								? 'text-rose-500'
								: isFocused
									? 'text-blue-600'
									: 'text-slate-500',
							labelBg ?? 'bg-transparent',
						)}>
						{label}
						{required && <span className='ml-1 text-rose-500'>*</span>}
					</label>

					<fieldset
						aria-hidden='true'
						className={cn(
							'pointer-events-none absolute inset-x-0 -top-1.5 -bottom-1.5 m-0 rounded-md border transition-all duration-300',
							hasError
								? isFocused
									? 'border-rose-500'
									: 'border-rose-400'
								: isFocused
									? 'border-blue-600'
									: 'border-slate-300',
						)}
						style={{ padding: '0 8px' }}>
						<legend
							className={cn(
								'invisible h-0 whitespace-nowrap transition-all duration-300 text-[11px]',
								!isFloating ? 'max-w-0 px-0' : 'max-w-full px-1',
							)}>
							<span className='inline-block px-1 font-semibold'>
								{label}
								{required && <span className='ml-1'>*</span>}
							</span>
						</legend>
					</fieldset>

					<div
						className={cn(
							'flex h-11 items-center gap-2 rounded-md bg-transparent px-4 transition-all duration-300',
						)}>
						{leftIcon && (
							<span className='shrink-0 text-slate-400'>{leftIcon}</span>
						)}

						<input
							ref={ref}
							id={inputId}
							type={isPasswordType && showPassword ? 'text' : type}
							value={value}
							defaultValue={defaultValue}
							onFocus={handleFocus}
							onBlur={handleBlur}
							onChange={handleChange}
							className={cn(
								'flex-1 min-w-0 bg-transparent py-2 text-[13px] text-slate-700 placeholder:opacity-0 focus:placeholder:opacity-100 placeholder:text-slate-300 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50',
								isPasswordType && 'pr-1',
								className,
							)}
							{...props}
						/>

						{rightIcon && !isPasswordType && (
							<span className='shrink-0 text-slate-400'>{rightIcon}</span>
						)}

						{isPasswordType && (
							<button
								type='button'
								className='shrink-0 text-slate-400 transition-colors hover:text-slate-600 focus:outline-none'
								onClick={() => setShowPassword((v) => !v)}
								tabIndex={-1}>
								{showPassword ? (
									<Eye className='h-4 w-4' />
								) : (
									<EyeOff className='h-4 w-4' />
								)}
								<span className='sr-only'>Toggle password visibility</span>
							</button>
						)}
					</div>
				</div>

				{(error || helperText) && (
					<p
						className={cn(
							'mt-3 px-1 text-[11px] leading-none',
							hasError ? 'text-rose-500' : 'text-slate-400',
						)}>
						{error ?? helperText}
					</p>
				)}
			</div>
		);
	},
);
LabeledInput.displayName = 'LabeledInput';

export { Input, LabeledInput };
