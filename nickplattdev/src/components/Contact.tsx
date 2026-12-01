import { useState, useCallback, ChangeEvent, FormEvent } from "react";
import { CONTACT } from "../constants";
import { SendIcon } from "./Icons";
import { ToastMessage } from "./Toast";
import Reveal from "./Reveal";

interface IForm {
	name: string;
	email: string;
	message: string;
	"bot-field": string;
}

interface IFormData extends IForm {
	"form-name": string;
}

interface IErrors {
	name?: string;
	email?: string;
	message?: string;
}

interface ContactProps {
	onNotify: (toast: ToastMessage) => void;
}

const encode = (data: IFormData): string =>
	Object.keys(data)
		.map(
			(key) =>
				`${encodeURIComponent(key)}=${encodeURIComponent(data[key as keyof IFormData])}`,
		)
		.join("&");

const validate = (formData: IForm): IErrors => {
	const formErrors: IErrors = {};
	if (!formData.name) formErrors.name = "Name is required";
	if (!formData.email) {
		formErrors.email = "Email is required";
	} else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
		formErrors.email = "Please enter a valid email address";
	}
	if (!formData.message) formErrors.message = "Message is required";
	return formErrors;
};

const inputClass = (hasError?: boolean) =>
	`w-full rounded-xl px-4 py-3 text-sm bg-[var(--bg-elevated)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/60 border transition-all duration-200 focus:outline-none focus:ring-2 ${
		hasError
			? "border-[var(--accent-rose)] focus:border-[var(--accent-rose)] focus:ring-[var(--accent-rose)]/25"
			: "border-[var(--border-hairline)] hover:border-[var(--border-strong)] focus:border-[var(--accent)] focus:ring-[var(--accent)]/20"
	}`;

const Contact = ({ onNotify }: ContactProps) => {
	const [formData, setFormData] = useState<IForm>({
		name: "",
		email: "",
		message: "",
		"bot-field": "",
	});
	const [errors, setErrors] = useState<IErrors>({});
	const [isSubmitting, setIsSubmitting] = useState(false);

	const handleChange = useCallback(
		(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
			const { name, value } = e.target;
			setFormData((prev) => ({ ...prev, [name]: value }));
			setErrors((prev) =>
				prev[name as keyof IErrors] ? { ...prev, [name]: undefined } : prev,
			);
		},
		[],
	);

	const handleSubmit = (e: FormEvent) => {
		e.preventDefault();
		if (isSubmitting) return;

		const trimmed: IForm = {
			name: formData.name.trim(),
			email: formData.email.trim(),
			message: formData.message.trim(),
			"bot-field": formData["bot-field"],
		};

		const validationErrors = validate(trimmed);
		setErrors(validationErrors);
		if (Object.keys(validationErrors).length > 0) return;

		setIsSubmitting(true);
		const data: IFormData = { "form-name": "contact-form", ...trimmed };

		fetch("/", {
			method: "POST",
			headers: { "Content-Type": "application/x-www-form-urlencoded" },
			body: encode(data),
		})
			.then((res) => {
				if (!res.ok) throw new Error("Request failed");
				onNotify({ type: "success", text: "Message sent successfully!" });
				setFormData({ name: "", email: "", message: "", "bot-field": "" });
				setErrors({});
			})
			.catch(() => {
				onNotify({
					type: "error",
					text: "Failed to send message. Please try again or email me directly.",
				});
			})
			.finally(() => {
				setIsSubmitting(false);
			});
	};

	return (
		<section id="contact" aria-label="Contact" className="max-w-[920px] mx-auto">
			<Reveal>
				<div className="pb-6 mb-8 border-b border-[var(--border-hairline)]">
					<h2 className="text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-[var(--ink-primary)]">
						Contact
					</h2>
					<p className="mt-2 text-sm sm:text-[15px] text-[var(--ink-secondary)]">
						Send a message below or reach out directly at{" "}
						<a
							href={`mailto:${CONTACT.email}`}
							className="prose-link font-mono text-xs sm:text-sm"
						>
							{CONTACT.email}
						</a>
						.
					</p>
				</div>
			</Reveal>

			<Reveal delay={70}>
				<form
					onSubmit={handleSubmit}
					id="contact-form"
					name="contact-form"
					noValidate
					className="space-y-5"
				>
					<input type="hidden" name="form-name" value="contact-form" />
					<p className="hidden" aria-hidden="true">
						<label>
							Don&apos;t fill this out if you&apos;re human:{" "}
							<input
								name="bot-field"
								tabIndex={-1}
								autoComplete="off"
								value={formData["bot-field"]}
								onChange={handleChange}
							/>
						</label>
					</p>

					<div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
						<div>
							<label
								htmlFor="name"
								className="block text-xs font-medium text-[var(--ink-muted)] mb-2"
							>
								Full Name
							</label>
							<input
								type="text"
								name="name"
								id="name"
								autoComplete="name"
								className={inputClass(Boolean(errors.name))}
								value={formData.name}
								onChange={handleChange}
								placeholder="Your Name"
								aria-invalid={Boolean(errors.name)}
								aria-describedby={errors.name ? "name-error" : undefined}
							/>
							{errors.name && (
								<p
									id="name-error"
									role="alert"
									className="mt-1.5 font-mono text-xs text-[var(--accent-rose)]"
								>
									{errors.name}
								</p>
							)}
						</div>

						<div>
							<label
								htmlFor="email"
								className="block text-xs font-medium text-[var(--ink-muted)] mb-2"
							>
								Email Address
							</label>
							<input
								type="email"
								name="email"
								id="email"
								autoComplete="email"
								className={inputClass(Boolean(errors.email))}
								value={formData.email}
								onChange={handleChange}
								placeholder="your_email@domain.com"
								aria-invalid={Boolean(errors.email)}
								aria-describedby={errors.email ? "email-error" : undefined}
							/>
							{errors.email && (
								<p
									id="email-error"
									role="alert"
									className="mt-1.5 font-mono text-xs text-[var(--accent-rose)]"
								>
									{errors.email}
								</p>
							)}
						</div>
					</div>

					<div>
						<label
							htmlFor="message"
							className="block text-xs font-medium text-[var(--ink-muted)] mb-2"
						>
							Message
						</label>
						<textarea
							name="message"
							id="message"
							rows={5}
							className={`${inputClass(Boolean(errors.message))} resize-y`}
							value={formData.message}
							onChange={handleChange}
							placeholder="Your Message..."
							aria-invalid={Boolean(errors.message)}
							aria-describedby={errors.message ? "message-error" : undefined}
						/>
						{errors.message && (
							<p
								id="message-error"
								role="alert"
								className="mt-1.5 font-mono text-xs text-[var(--accent-rose)]"
							>
								{errors.message}
							</p>
						)}
					</div>

					<div className="pt-2 flex items-center justify-between gap-4 flex-wrap">
						<button
							type="submit"
							id="form-btn"
							disabled={isSubmitting}
							className="obsidian-btn obsidian-btn-accent px-6 py-2.5 disabled:opacity-60 disabled:cursor-not-allowed"
						>
							<span>{isSubmitting ? "Sending..." : "Send"}</span>
							<SendIcon className="w-3.5 h-3.5" />
						</button>
					</div>
				</form>
			</Reveal>
		</section>
	);
};

export default Contact;
