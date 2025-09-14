
import React, { createContext, useState, useContext, ReactNode } from 'react';
import type { Tool, Game } from '../types';
import { INITIAL_TOOLS, INITIAL_GAMES } from '../constants';

interface AppContextType {
  tools: Tool[];
  games: Game[];
  addTool: (tool: Omit<Tool, 'id'>) => void;
  updateTool: (tool: Tool) => void;
  deleteTool: (id: string) => void;
  addGame: (game: Omit<Game, 'id'>) => void;
  updateGame: (game: Game) => void;
  deleteGame: (id: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [tools, setTools] = useState<Tool[]>(INITIAL_TOOLS);
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);

  const addTool = (toolData: Omit<Tool, 'id'>) => {
    const newTool: Tool = { ...toolData, id: `t${Date.now()}` };
    setTools(prev => [...prev, newTool]);
  };

  const updateTool = (updatedTool: Tool) => {
    setTools(prev => prev.map(tool => tool.id === updatedTool.id ? updatedTool : tool));
  };

  const deleteTool = (id: string) => {
    setTools(prev => prev.filter(tool => tool.id !== id));
  };

  const addGame = (gameData: Omit<Game, 'id'>) => {
    const newGame: Game = { ...gameData, id: `g${Date.now()}` };
    setGames(prev => [...prev, newGame]);
  };
  
  const updateGame = (updatedGame: Game) => {
    setGames(prev => prev.map(game => game.id === updatedGame.id ? updatedGame : game));
  };

  const deleteGame = (id: string) => {
    setGames(prev => prev.filter(game => game.id !== id));
  };


  const value = {
    tools,
    games,
    addTool,
    updateTool,
    deleteTool,
    addGame,
    updateGame,
    deleteGame,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppData = (): AppContextType => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppData must be used within an AppProvider');
  }
  return context;
};
