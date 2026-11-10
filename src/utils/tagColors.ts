export interface TagStyle {
  bg: string;
  text: string;
  border: string;
  dot: string;
}

export const TAG_COLOR_MAP: Record<string, TagStyle> = {
  amber: {
    bg: 'bg-amber-500/10 dark:bg-amber-500/15',
    text: 'text-amber-700 dark:text-amber-300',
    border: 'border-amber-500/25',
    dot: 'bg-amber-500'
  },
  emerald: {
    bg: 'bg-emerald-500/10 dark:bg-emerald-500/15',
    text: 'text-emerald-700 dark:text-emerald-300',
    border: 'border-emerald-500/25',
    dot: 'bg-emerald-500'
  },
  purple: {
    bg: 'bg-purple-500/10 dark:bg-purple-500/15',
    text: 'text-purple-700 dark:text-purple-300',
    border: 'border-purple-500/25',
    dot: 'bg-purple-500'
  },
  rose: {
    bg: 'bg-rose-500/10 dark:bg-rose-500/15',
    text: 'text-rose-700 dark:text-rose-300',
    border: 'border-rose-500/25',
    dot: 'bg-rose-500'
  },
  blue: {
    bg: 'bg-blue-500/10 dark:bg-blue-500/15',
    text: 'text-blue-700 dark:text-blue-300',
    border: 'border-blue-500/25',
    dot: 'bg-blue-500'
  },
  cyan: {
    bg: 'bg-cyan-500/10 dark:bg-cyan-500/15',
    text: 'text-cyan-700 dark:text-cyan-300',
    border: 'border-cyan-500/25',
    dot: 'bg-cyan-500'
  },
  indigo: {
    bg: 'bg-indigo-500/10 dark:bg-indigo-500/15',
    text: 'text-indigo-700 dark:text-indigo-300',
    border: 'border-indigo-500/25',
    dot: 'bg-indigo-500'
  }
};

export const getTagStyle = (colorName?: string): TagStyle => {
  if (!colorName) return TAG_COLOR_MAP.blue;
  return TAG_COLOR_MAP[colorName.toLowerCase()] || TAG_COLOR_MAP.blue;
};
