import { Component, ErrorInfo, ReactNode } from "react";

interface Props {
	children: ReactNode;
	fallback?: ReactNode;
}

interface State {
	hasError: boolean;
	error?: Error;
}

class ErrorBoundary extends Component<Props, State> {
	constructor(props: Props) {
		super(props);
		this.state = { hasError: false };
	}

	static getDerivedStateFromError(error: Error): State {
		return { hasError: true, error };
	}

	componentDidCatch(error: Error, errorInfo: ErrorInfo) {
		console.error("Error caught by boundary:", error, errorInfo);
	}

	render() {
		if (this.state.hasError) {
			return (
				this.props.fallback || (
					<div className="min-h-screen flex items-center justify-center bg-[var(--bg-page)] text-[var(--ink-primary)] px-6">
						<div className="text-center max-w-md space-y-4">
							<h2 className="text-2xl font-semibold tracking-tight">
								Something went wrong
							</h2>
							<p className="text-sm text-[var(--ink-secondary)]">
								Sorry, something unexpected happened. Please try refreshing the page.
							</p>
							<button
								type="button"
								onClick={() => window.location.reload()}
								className="obsidian-btn obsidian-btn-accent"
							>
								Refresh Page
							</button>
						</div>
					</div>
				)
			);
		}

		return this.props.children;
	}
}

export default ErrorBoundary;
