
export type CursorType = 'default' | 'pointer' | 'text' | 'image' | 'drag' | 'explore' | 'hidden';

export interface CursorContextState {
  type: CursorType;
  label: string;
  setType: (type: CursorType, label?: string) => void;
}

export interface InteractiveProps {
  children: React.ReactNode;
  cursorType?: CursorType;
  label?: string;
  className?: string;
  onClick?: () => void;
}
