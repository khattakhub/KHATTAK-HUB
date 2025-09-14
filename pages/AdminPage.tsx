
import React, { useState } from 'react';
import { useAppData } from '../contexts/AppContext';
import type { Tool, Game } from '../types';
import { TOOL_CATEGORIES } from '../constants';
import Button from '../components/Button';

const AdminPage: React.FC = () => {
  const { tools, games, addTool, updateTool, deleteTool, addGame, updateGame, deleteGame } = useAppData();

  const [editingTool, setEditingTool] = useState<Tool | null>(null);
  const [editingGame, setEditingGame] = useState<Game | null>(null);

  const handleToolSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const toolData = Object.fromEntries(formData.entries()) as Omit<Tool, 'id'>;
    if (editingTool) {
      updateTool({ ...editingTool, ...toolData });
      setEditingTool(null);
    } else {
      addTool(toolData);
    }
    e.currentTarget.reset();
  };
  
  const handleGameSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const gameData = Object.fromEntries(formData.entries()) as Omit<Game, 'id'>;
    if (editingGame) {
      updateGame({ ...editingGame, ...gameData });
      setEditingGame(null);
    } else {
      addGame(gameData);
    }
    e.currentTarget.reset();
  };

  const formClasses = "space-y-4 bg-brand-secondary p-6 rounded-lg";
  const labelClasses = "block text-sm font-medium text-brand-light";
  const inputClasses = "mt-1 block w-full bg-brand-primary border-brand-secondary rounded-md p-2 focus:ring-brand-accent focus:border-brand-accent";

  return (
    <div className="space-y-12 animate-fade-in-up">
      <h1 className="text-4xl font-extrabold text-center">Admin Dashboard</h1>
      
      <div className="grid md:grid-cols-2 gap-12">
        {/* Tools Management */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Manage Tools</h2>
          <form onSubmit={handleToolSubmit} className={formClasses}>
            <h3 className="text-lg font-semibold">{editingTool ? 'Edit Tool' : 'Add New Tool'}</h3>
            <input type="hidden" name="id" defaultValue={editingTool?.id || ''} />
            <div>
              <label htmlFor="name" className={labelClasses}>Tool Name</label>
              <input type="text" name="name" defaultValue={editingTool?.name || ''} className={inputClasses} required />
            </div>
            <div>
              <label htmlFor="description" className={labelClasses}>Description</label>
              <textarea name="description" defaultValue={editingTool?.description || ''} className={inputClasses} required />
            </div>
            <div>
              <label htmlFor="imageUrl" className={labelClasses}>Image URL</label>
              <input type="text" name="imageUrl" defaultValue={editingTool?.imageUrl || ''} className={inputClasses} required />
            </div>
             <div>
              <label htmlFor="link" className={labelClasses}>Tool Link</label>
              <input type="text" name="link" defaultValue={editingTool?.link || '#'} className={inputClasses} required />
            </div>
            <div>
                <label htmlFor="category" className={labelClasses}>Category</label>
                <select name="category" defaultValue={editingTool?.category || ''} className={inputClasses} required>
                    {TOOL_CATEGORIES.filter(c => c !== 'All').map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>
            <div className="flex gap-4">
              <Button type="submit">{editingTool ? 'Update Tool' : 'Add Tool'}</Button>
              {editingTool && <Button variant="secondary" onClick={() => setEditingTool(null)}>Cancel</Button>}
            </div>
          </form>

          <div className="mt-8 space-y-4">
            {tools.map(tool => (
              <div key={tool.id} className="bg-brand-secondary p-4 rounded-lg flex justify-between items-center">
                <span>{tool.name}</span>
                <div className="space-x-2">
                  <Button onClick={() => setEditingTool(tool)} variant="secondary" className="px-3 py-1 text-sm">Edit</Button>
                  <Button onClick={() => deleteTool(tool.id)} variant="danger" className="px-3 py-1 text-sm">Delete</Button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Games Management */}
        <section>
          <h2 className="text-2xl font-bold mb-6">Manage Games</h2>
          <form onSubmit={handleGameSubmit} className={formClasses}>
             <h3 className="text-lg font-semibold">{editingGame ? 'Edit Game' : 'Add New Game'}</h3>
            <input type="hidden" name="id" defaultValue={editingGame?.id || ''} />
            <div>
              <label htmlFor="name" className={labelClasses}>Game Name</label>
              <input type="text" name="name" defaultValue={editingGame?.name || ''} className={inputClasses} required />
            </div>
            <div>
              <label htmlFor="description" className={labelClasses}>Description</label>
              <textarea name="description" defaultValue={editingGame?.description || ''} className={inputClasses} required />
            </div>
            <div>
              <label htmlFor="imageUrl" className={labelClasses}>Image URL</label>
              <input type="text" name="imageUrl" defaultValue={editingGame?.imageUrl || ''} className={inputClasses} required />
            </div>
             <div>
              <label htmlFor="link" className={labelClasses}>Game Link</label>
              <input type="text" name="link" defaultValue={editingGame?.link || '#'} className={inputClasses} required />
            </div>
            <div className="flex gap-4">
              <Button type="submit">{editingGame ? 'Update Game' : 'Add Game'}</Button>
              {editingGame && <Button variant="secondary" onClick={() => setEditingGame(null)}>Cancel</Button>}
            </div>
          </form>

          <div className="mt-8 space-y-4">
            {games.map(game => (
              <div key={game.id} className="bg-brand-secondary p-4 rounded-lg flex justify-between items-center">
                <span>{game.name}</span>
                 <div className="space-x-2">
                  <Button onClick={() => setEditingGame(game)} variant="secondary" className="px-3 py-1 text-sm">Edit</Button>
                  <Button onClick={() => deleteGame(game.id)} variant="danger" className="px-3 py-1 text-sm">Delete</Button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default AdminPage;
