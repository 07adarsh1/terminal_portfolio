import { TERMINAL_CONSTANTS } from "./constants";

export class CommandHistory {
  private history: string[] = [];
  private cursor: number = -1;
  private tempInput: string = "";
  private storageKey = "adarsh_terminal_history";

  constructor() {
    this.loadFromStorage();
  }

  private loadFromStorage(): void {
    if (typeof window === "undefined") return;
    try {
      const saved = sessionStorage.getItem(this.storageKey);
      if (saved) {
        this.history = JSON.parse(saved);
        this.cursor = this.history.length;
      }
    } catch {
      // Ignore sessionStorage issues
    }
  }

  private saveToStorage(): void {
    if (typeof window === "undefined") return;
    try {
      sessionStorage.setItem(
        this.storageKey,
        JSON.stringify(this.history.slice(-TERMINAL_CONSTANTS.MAX_HISTORY_ITEMS))
      );
    } catch {
      // Ignore
    }
  }

  public push(command: string): void {
    const trimmed = command.trim();
    if (!trimmed) return;

    // Avoid duplicate immediate entries
    if (this.history[this.history.length - 1] !== trimmed) {
      this.history.push(trimmed);
      if (this.history.length > TERMINAL_CONSTANTS.MAX_HISTORY_ITEMS) {
        this.history.shift();
      }
      this.saveToStorage();
    }
    this.cursor = this.history.length;
    this.tempInput = "";
  }

  public navigateUp(currentInput: string): string {
    if (this.history.length === 0) return currentInput;

    if (this.cursor === this.history.length) {
      this.tempInput = currentInput;
    }

    if (this.cursor > 0) {
      this.cursor--;
      return this.history[this.cursor];
    }

    return this.history[0];
  }

  public navigateDown(): string {
    if (this.history.length === 0) return "";

    if (this.cursor < this.history.length - 1) {
      this.cursor++;
      return this.history[this.cursor];
    }

    if (this.cursor === this.history.length - 1) {
      this.cursor = this.history.length;
      return this.tempInput;
    }

    return this.tempInput;
  }

  public resetCursor(): void {
    this.cursor = this.history.length;
    this.tempInput = "";
  }

  public getAll(): string[] {
    return [...this.history];
  }

  public clear(): void {
    this.history = [];
    this.cursor = -1;
    this.tempInput = "";
    if (typeof window !== "undefined") {
      sessionStorage.removeItem(this.storageKey);
    }
  }
}
