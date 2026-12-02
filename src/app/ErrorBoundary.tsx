import { Component, type ReactNode } from "react";

/** Keeps the navigation usable if a page throws while rendering. */
export class ErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error: unknown) { console.error(error); }
  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <div className="docs missing">
        <h1>تعذّر عرض الصفحة · This page could not be shown</h1>
        <button type="button" className="btn solid" onClick={() => location.reload()}>إعادة التحميل · Reload</button>
      </div>
    );
  }
}
