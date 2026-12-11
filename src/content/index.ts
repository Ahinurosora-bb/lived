import atomicHabits from '../../content/atomic-habits.json';
import phone from '../../content/break-up-with-your-phone.json';
import money from '../../content/psychology-of-money.json';
import subtleArt from '../../content/subtle-art.json';

export type Book = typeof atomicHabits;
export type Day = Book['days'][number];

export const books: Book[] = [phone, subtleArt, money, atomicHabits];

// Lumi's outfit for each book, from DESIGN.md.
const outfits: Record<string, number> = {
  'atomic-habits': require('../../assets/lumi/blue.png'),
  'psychology-of-money': require('../../assets/lumi/green.png'),
  'break-up-with-your-phone': require('../../assets/lumi/pink.png'),
  'subtle-art': require('../../assets/lumi/amber.png'),
};

export const outfitFor = (bookId?: string) => outfits[bookId ?? ''] ?? outfits['atomic-habits'];
