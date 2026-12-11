import atomicHabits from '../../content/atomic-habits.json';
import phone from '../../content/break-up-with-your-phone.json';
import money from '../../content/psychology-of-money.json';
import subtleArt from '../../content/subtle-art.json';

export type Book = typeof atomicHabits;
export type Day = Book['days'][number];

export const books: Book[] = [phone as Book, subtleArt as Book, money as Book, atomicHabits];

// Cover colours and Lumi's outfit for each book, from DESIGN.md.
export const looks: Record<string, { cover: string; onCover: string; tint: string; lumi: number }> = {
  'atomic-habits': { cover: '#34495E', onCover: '#FFFEFA', tint: '#DDE4EC', lumi: require('../../assets/lumi/blue.png') },
  'psychology-of-money': { cover: '#C9A962', onCover: '#181816', tint: '#C9A962', lumi: require('../../assets/lumi/green.png') },
  'break-up-with-your-phone': { cover: '#2E4A36', onCover: '#FFFEFA', tint: '#DCE5D7', lumi: require('../../assets/lumi/pink.png') },
  'subtle-art': { cover: '#B85D43', onCover: '#060606', tint: '#EEDAD3', lumi: require('../../assets/lumi/amber.png') },
};
