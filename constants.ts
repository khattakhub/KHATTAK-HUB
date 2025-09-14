
import type { Tool, Game } from './types';

export const INITIAL_TOOLS: Tool[] = [
  {
    id: 't1',
    name: 'Code Formatter',
    description: 'Automatically format your code in various languages with our smart formatter.',
    imageUrl: 'https://picsum.photos/seed/tool1/400/300',
    link: '#',
    category: 'Development',
  },
  {
    id: 't2',
    name: 'Image Compressor',
    description: 'Reduce image file sizes without losing quality for faster web performance.',
    imageUrl: 'https://picsum.photos/seed/tool2/400/300',
    link: '#',
    category: 'Design',
  },
  {
    id: 't3',
    name: 'JSON Validator',
    description: 'Validate and format your JSON data to ensure it is error-free.',
    imageUrl: 'https://picsum.photos/seed/tool3/400/300',
    link: '#',
    category: 'Development',
  },
  {
    id: 't4',
    name: 'Color Palette Generator',
    description: 'Create beautiful and accessible color palettes for your next project.',
    imageUrl: 'https://picsum.photos/seed/tool4/400/300',
    link: '#',
    category: 'Design',
  },
  {
    id: 't5',
    name: 'Markdown Editor',
    description: 'A real-time Markdown editor with live preview and useful shortcuts.',
    imageUrl: 'https://picsum.photos/seed/tool5/400/300',
    link: '#',
    category: 'Productivity',
  },
  {
    id: 't6',
    name: 'SEO Keyword Finder',
    description: 'Discover relevant keywords to boost your website\'s search engine ranking.',
    imageUrl: 'https://picsum.photos/seed/tool6/400/300',
    link: '#',
    category: 'Marketing',
  }
];

export const INITIAL_GAMES: Game[] = [
  {
    id: 'g1',
    name: 'Space Invaders',
    description: 'A modern remake of the classic arcade shooter. Defend the earth!',
    imageUrl: 'https://picsum.photos/seed/game1/400/300',
    link: '#',
  },
  {
    id: 'g2',
    name: 'Tetris Blitz',
    description: 'The timeless puzzle game, reimagined with fast-paced action and power-ups.',
    imageUrl: 'https://picsum.photos/seed/game2/400/300',
    link: '#',
  },
  {
    id: 'g3',
    name: 'Sudoku Zen',
    description: 'Relax and train your brain with our beautiful and intuitive Sudoku.',
    imageUrl: 'https://picsum.photos/seed/game3/400/300',
    link: '#',
  },
  {
    id: 'g4',
    name: 'Platformer Dash',
    description: 'Jump and dash through challenging levels in this exciting platformer game.',
    imageUrl: 'https://picsum.photos/seed/game4/400/300',
    link: '#',
  }
];

export const TOOL_CATEGORIES = ['All', 'Development', 'Design', 'Productivity', 'Marketing'];
