const KEYS = {
  RECENT_TOPICS: 'daily_ai_briefer_recent_topics',
  GENERATION_COUNT: 'daily_ai_briefer_gen_count',
  LAST_GENERATED: 'daily_ai_briefer_last_gen_time',
};

/**
 * Retrieves the list of recent topics from LocalStorage.
 */
export function getRecentTopics(): string[] {
  try {
    const raw = localStorage.getItem(KEYS.RECENT_TOPICS);
    return raw ? JSON.parse(raw) : [];
  } catch (error) {
    console.error('Failed to read recent topics from localStorage', error);
    return [];
  }
}

/**
 * Adds a topic to the list of recent topics (maintains max 5, moves to front if exists).
 */
export function saveRecentTopic(topic: string): string[] {
  try {
    const current = getRecentTopics();
    // Filter out existing and keep it case-insensitive or exact
    const filtered = current.filter(t => t.toLowerCase() !== topic.toLowerCase());
    const updated = [topic, ...filtered].slice(0, 5);
    localStorage.setItem(KEYS.RECENT_TOPICS, JSON.stringify(updated));
    return updated;
  } catch (error) {
    console.error('Failed to save recent topic to localStorage', error);
    return [];
  }
}

/**
 * Retrieves the total number of briefs generated.
 */
export function getGenerationCount(): number {
  try {
    const raw = localStorage.getItem(KEYS.GENERATION_COUNT);
    return raw ? parseInt(raw, 10) : 0;
  } catch {
    return 0;
  }
}

/**
 * Increments and returns the total number of briefs generated.
 */
export function incrementGenerationCount(): number {
  try {
    const current = getGenerationCount();
    const updated = current + 1;
    localStorage.setItem(KEYS.GENERATION_COUNT, updated.toString());
    return updated;
  } catch (error) {
    console.error('Failed to increment generation count', error);
    return 0;
  }
}

/**
 * Retrieves the last generated time string (e.g. "2:45 PM").
 */
export function getLastGeneratedTime(): string | null {
  return localStorage.getItem(KEYS.LAST_GENERATED);
}

/**
 * Updates the last generated time to the current localized time.
 */
export function saveLastGeneratedTime(): string {
  try {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    localStorage.setItem(KEYS.LAST_GENERATED, timeString);
    return timeString;
  } catch (error) {
    console.error('Failed to save last generated time', error);
    return '';
  }
}
