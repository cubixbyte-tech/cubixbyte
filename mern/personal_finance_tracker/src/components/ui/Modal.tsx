import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';

import { cn } from '@/lib/utils';

import { type ModalProps } from '@/types/modal';

export function Modal({
	open,
	onClose,
	title,
	children,
	footer,
	className,
	headerClassName,
	titleClassName,
	headerRight,
}: ModalProps) {
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		setMounted(true);
	}, []);

	// Close on Escape key
	useEffect(() => {
		if (!open) return;
		const handler = (e: KeyboardEvent) => {
			if (e.key === 'Escape') onClose();
		};
		window.addEventListener('keydown', handler);
		return () => window.removeEventListener('keydown', handler);
	}, [open, onClose]);

	// Lock body scroll when open
	useEffect(() => {
		if (open) {
			const originalStyle = window.getComputedStyle(document.body).overflow;
			document.body.style.overflow = 'hidden';
			return () => {
				document.body.style.overflow = originalStyle;
			};
		}
	}, [open]);

	if (!open || !mounted) return null;

	return createPortal(
		<div className='fixed inset-0 z-[9999] flex items-center justify-center'>
			{/* Backdrop */}
			<div
				className='absolute inset-0 bg-black/40 backdrop-blur-[2px]'
				onClick={onClose}
			/>
			{/* Panel */}
			<div
				className={cn(
					'relative z-10 bg-white rounded-2xl shadow-xl w-full mx-4 max-h-[90vh] flex flex-col overflow-hidden',
					className,
				)}
				onClick={(e) => e.stopPropagation()}>
				{/* Header */}
				<div
					className={cn(
						'flex items-center justify-between px-6 py-5 bg-[#6366F10A] border-b border-indigo-50/50 rounded-t-2xl mb-4',
						headerClassName,
					)}>
					<h2
						className={cn(
							'text-[17px] font-semibold text-slate-800',
							titleClassName,
						)}>
						{title}
					</h2>
					<div className='flex items-center gap-2'>{headerRight}</div>
				</div>

				{/* Body */}
				<div className='flex-1 overflow-y-auto thin-scrollbar min-h-0'>
					{children}
				</div>

				{/* Footer */}
				{footer && (
					<div className='px-6 py-4 bg-white border-t border-slate-100'>
						{footer}
					</div>
				)}
			</div>
		</div>,
		document.body,
	);
}
