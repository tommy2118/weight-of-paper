import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  connect() {
    if (this.shouldShow()) {
      this.createProgressBar();
      this.boundUpdateProgress = this.updateProgress.bind(this);
      window.addEventListener("scroll", this.boundUpdateProgress);
      this.updateProgress();
    }
  }

  disconnect() {
    if (this.boundUpdateProgress) {
      window.removeEventListener("scroll", this.boundUpdateProgress);
    }
    if (this.progressBar) {
      this.progressBar.remove();
    }
  }

  shouldShow() {
    const main = document.querySelector("main");
    return main && main.textContent.length > 1000;
  }

  createProgressBar() {
    this.progressBar = document.createElement("div");
    this.progressBar.className = "reading-progress";
    this.progressBar.style.width = "0%";
    document.body.prepend(this.progressBar);
  }

  updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    this.progressBar.style.width = `${Math.min(progress, 100)}%`;
  }
}
