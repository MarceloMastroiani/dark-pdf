import { Plugin } from "obsidian";

export default class DarkPdfPlugin extends Plugin {
	enabled = true;

	async onload() {
		// Activar por defecto
		document.body.classList.add("dark-pdf-mode");

		// Toggle manual
		this.addCommand({
			id: "toggle-dark-pdf",
			name: "Toggle Dark PDF",
			callback: () => {
				this.enabled = !this.enabled;
				document.body.classList.toggle("dark-pdf-mode", this.enabled);
			},
		});

		// Solo aplicar cuando abrís PDFs
		this.registerEvent(
			this.app.workspace.on("file-open", (file) => {
				if (file?.extension === "pdf" && this.enabled) {
					document.body.classList.add("dark-pdf-mode");
				}
			}),
		);
	}

	onunload() {
		document.body.classList.remove("dark-pdf-mode");
	}
}
