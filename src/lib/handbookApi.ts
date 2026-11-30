export type HandbookBlockType = 'prose' | 'code' | 'error' | 'answer' | 'label' | 'table';

export interface HandbookBlock {
  type: HandbookBlockType;
  text: string;
}

export interface HandbookChapter {
  part: string;
  number: string;
  title: string;
  startPage: number;
  endPage: number;
  blocks: HandbookBlock[];
}

let cache: Promise<HandbookChapter[]> | null = null;

export function fetchHandbook(): Promise<HandbookChapter[]> {
  if (!cache) {
    cache = fetch('/data/postgresql-handbook.json')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load handbook');
        return res.json();
      })
      .catch((err) => {
        cache = null;
        throw err;
      });
  }
  return cache;
}
