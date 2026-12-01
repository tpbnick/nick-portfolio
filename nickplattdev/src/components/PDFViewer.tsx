import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import { CloseIcon, DownloadIcon, ExternalLinkIcon } from "./Icons";

interface PDFViewerProps {
	isOpen: boolean;
	onClose: () => void;
	pdfUrl: string;
	title: string;
}

const PDFViewer = ({ isOpen, onClose, pdfUrl, title }: PDFViewerProps) => {
	const [isVisible, setIsVisible] = useState(false);
	const closeTimerRef = useRef<number | null>(null);
	const closeButtonRef = useRef<HTMLButtonElement | null>(null);
	const previousFocusRef = useRef<HTMLElement | null>(null);

	const handleClose = useCallback(() => {
		if (closeTimerRef.current !== null) return;
		setIsVisible(false);
		closeTimerRef.current = window.setTimeout(() => {
			closeTimerRef.current = null;
			onClose();
		}, 200);
	}, [onClose]);

	useEffect(() => {
		if (!isOpen) return;
		previousFocusRef.current = document.activeElement as HTMLElement | null;
		const timer = window.setTimeout(() => {
			setIsVisible(true);
			closeButtonRef.current?.focus();
		}, 10);
		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = "hidden";

		const onKeyDown = (e: KeyboardEvent) => {
			if (e.key === "Escape") handleClose();
		};
		window.addEventListener("keydown", onKeyDown);

		return () => {
			window.clearTimeout(timer);
			if (closeTimerRef.current !== null) {
				window.clearTimeout(closeTimerRef.current);
				closeTimerRef.current = null;
			}
			document.body.style.overflow = previousOverflow;
			window.removeEventListener("keydown", onKeyDown);
			previousFocusRef.current?.focus?.();
		};
	}, [isOpen, handleClose]);

	const handleBackdropClick = (e: React.MouseEvent) => {
		if (e.target === e.currentTarget) handleClose();
	};

	return createPortal(
		<div
			role="dialog"
			aria-modal="true"
			aria-label={title}
			className={`fixed inset-0 flex items-center justify-center z-[70] p-3 sm:p-6 bg-black/70 backdrop-blur-sm transition-opacity duration-200 ${
				isVisible ? "opacity-100" : "opacity-0"
			}`}
			onClick={handleBackdropClick}
		>
			<div
				className={`bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-2xl shadow-2xl max-w-4xl w-full h-[88vh] flex flex-col overflow-hidden transition-all duration-200 ease-out ${
					isVisible ? "scale-100 translate-y-0" : "scale-[0.97] translate-y-3"
				}`}
			>
				<div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[var(--border-hairline)]">
					<h3 className="text-sm font-medium text-[var(--ink-primary)] truncate">
						{title}
					</h3>

					<div className="flex items-center gap-2 shrink-0">
						<a
							href={pdfUrl}
							target="_blank"
							rel="noopener noreferrer"
							className="obsidian-btn text-xs py-1.5 px-3"
							aria-label={`Open ${title} in new tab`}
							title="Open PDF in new tab"
						>
							<ExternalLinkIcon className="w-3.5 h-3.5" />
							<span className="hidden sm:inline">Open</span>
						</a>
						<a
							href={pdfUrl}
							download
							className="obsidian-btn text-xs py-1.5 px-3"
							aria-label={`Download ${title}`}
							title="Download PDF"
						>
							<DownloadIcon className="w-3.5 h-3.5" />
							<span className="hidden sm:inline">Download</span>
						</a>
						<button
							ref={closeButtonRef}
							type="button"
							onClick={handleClose}
							className="obsidian-btn p-2"
							aria-label="Close PDF viewer"
							title="Close (Esc)"
						>
							<CloseIcon className="w-4 h-4" />
						</button>
					</div>
				</div>

				<div className="flex-1 bg-[var(--bg-subtle)] p-2.5 sm:p-3">
					<iframe
						src={pdfUrl}
						className="w-full h-full border-0 rounded-xl bg-white"
						title={title}
					/>
				</div>
			</div>
		</div>,
		document.body,
	);
};

export default PDFViewer;
