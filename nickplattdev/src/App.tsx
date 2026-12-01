import "./App.css";
import { lazy, Suspense, useCallback, useState } from "react";
import { useTheme } from "./hooks/useTheme";
import { usePDFViewer } from "./hooks/usePDFViewer";
import ThemeToggle from "./components/ThemeToggle";
import Hero from "./components/Hero";
import SectionDock from "./components/SectionDock";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Toast, { ToastMessage } from "./components/Toast";
import ResumePDF from "./assets/pdfs/platt_resume_2026_cleared.pdf";

const About = lazy(() => import("./components/About"));
const PDFViewer = lazy(() => import("./components/PDFViewer"));

function App() {
	const { isDark, toggleTheme } = useTheme();
	const { selectedPDF, openPDF, closePDF } = usePDFViewer();
	const [toast, setToast] = useState<ToastMessage | null>(null);

	const handleOpenResume = useCallback(() => {
		openPDF(ResumePDF, "Nicholas Platt — Resume (2026)");
	}, [openPDF]);

	const handleDismissToast = useCallback(() => {
		setToast(null);
	}, []);

	return (
		<div id="top" className="min-h-screen text-[var(--ink-primary)] relative">
			<div className="absolute top-4 right-4 md:fixed md:top-5 md:right-5 z-50">
				<ThemeToggle isDark={isDark} onToggle={toggleTheme} />
			</div>

			<Hero isDark={isDark} onOpenResume={handleOpenResume} />
			<SectionDock />

			<main className="px-5 sm:px-8 space-y-24 sm:space-y-32 pb-20">
				<Experience />
				<Projects />
				<Skills />
				<Education onOpenDiploma={openPDF} />
				<Suspense fallback={<section id="about" className="max-w-[920px] mx-auto min-h-[320px]" />}>
					<About />
				</Suspense>
				<Contact onNotify={setToast} />
			</main>

			<Footer />

			{selectedPDF && (
				<Suspense fallback={null}>
					<PDFViewer
						isOpen
						onClose={closePDF}
						pdfUrl={selectedPDF.url}
						title={selectedPDF.title}
					/>
				</Suspense>
			)}

			<Toast toast={toast} onDismiss={handleDismissToast} />
		</div>
	);
}

export default App;
