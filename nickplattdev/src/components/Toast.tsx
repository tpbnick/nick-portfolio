import { useEffect } from "react";
import { CloseIcon } from "./Icons";

export interface ToastMessage {
	type: "success" | "error";
	text: string;
}

interface ToastProps {
	toast: ToastMessage | null;
	onDismiss: () => void;
}

const Toast = ({ toast, onDismiss }: ToastProps) => {
	useEffect(() => {
		if (!toast) return;
		const timer = window.setTimeout(onDismiss, toast.type === "error" ? 7000 : 5000);
		return () => window.clearTimeout(timer);
	}, [toast, onDismiss]);

	if (!toast) return null;

	const isSuccess = toast.type === "success";

	return (
		<div
			role={isSuccess ? "status" : "alert"}
			aria-live={isSuccess ? "polite" : "assertive"}
			className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] px-4 w-full max-w-md pointer-events-none"
		>
			<div
				className={`pointer-events-auto flex items-center justify-between gap-3 px-4 py-3 rounded-xl border backdrop-blur-md shadow-[var(--shadow-hover)] text-sm ${
					isSuccess
						? "bg-[var(--bg-elevated)] border-[var(--accent-emerald)]/40 text-[var(--ink-primary)]"
						: "bg-[var(--bg-elevated)] border-[var(--accent-rose)]/45 text-[var(--ink-primary)]"
				}`}
			>
				<div className="flex items-center gap-2.5 min-w-0">
					<span
						aria-hidden="true"
						className={`w-2 h-2 rounded-full shrink-0 ${
							isSuccess ? "bg-[var(--accent-emerald)]" : "bg-[var(--accent-rose)]"
						}`}
					/>
					<span className="leading-snug">{toast.text}</span>
				</div>
				<button
					type="button"
					onClick={onDismiss}
					aria-label="Dismiss notification"
					className="p-1 rounded-full text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:bg-[var(--bg-hover)] transition-colors cursor-pointer shrink-0"
				>
					<CloseIcon className="w-3.5 h-3.5" />
				</button>
			</div>
		</div>
	);
};

export default Toast;
