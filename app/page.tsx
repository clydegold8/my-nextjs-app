'use client';

import { useState } from 'react';
import { toast } from 'sonner';
// Define the User interface based on the provided data structure
interface User {
  id: number;
  name: string;
  _id: string;
}

// Initial mock data
const INITIAL_USERS: User[] = [
  { id: 1, name: "Alice", _id: "esfslnDIyIMICfik" },
  { id: 2, name: "Bob", _id: "UEOyFiV3LdLQCP4U" }
];

export default function Dashboard() {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [newName, setNewName] = useState('');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');

  // Generate a random string for _id (mocking backend behavior)
  const generateId = () => Math.random().toString(36).substr(2, 16);

  const addUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newUser: User = {
      id: users.length > 0 ? Math.max(...users.map(u => u.id)) + 1 : 1, // Simple auto-increment
      name: newName,
      _id: generateId()
    };

    setUsers([...users, newUser]);
    setNewName('');
    toast.success('User added successfully');
  };

  const startEdit = (user: User) => {
    setEditingId(user.id);
    setEditName(user.name);
  };

  const saveEdit = (id: number) => {
    if (!editName.trim()) return;
    setUsers(users.map(user =>
      user.id === id ? { ...user, name: editName } : user
    ));
    setEditingId(null);
    setEditName('');
    toast.success('User updated successfully');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditName('');
  };

  const deleteUser = (id: number) => {
    setUsers(users.filter(user => user.id !== id));
    toast.success('User deleted successfully');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-4 sm:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto">
        <header className="mb-8 text-center sm:text-left">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">User Management Dashboard</h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">Manage your users with simple CRUD operations.</p>
        </header>

        {/* Add User Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-xl font-semibold mb-4 text-gray-800 dark:text-white">Add New User</h2>
          <form onSubmit={addUser} className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Enter user name"
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
            />
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition-colors duration-200"
            >
              Add User
            </button>
          </form>
        </div>

        {/* User List Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h2 className="text-xl font-semibold text-gray-800 dark:text-white">Current Users</h2>
          </div>

          {users.length === 0 ? (
            <div className="p-8 text-center text-gray-500 dark:text-gray-400">
              No users found. Add one above!
            </div>
          ) : (
            <ul className="divide-y divide-gray-200 dark:divide-gray-700">
              {users.map((user) => (
                <li key={user.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    {editingId === user.id ? (
                      // Edit Mode
                      <div className="flex-1 flex gap-4 items-center">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          className="flex-1 p-2 border border-blue-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                          autoFocus
                        />
                        <div className="flex gap-2">
                          <button
                            onClick={() => saveEdit(user.id)}
                            className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm transition-colors"
                          >
                            Save
                          </button>
                          <button
                            onClick={cancelEdit}
                            className="bg-gray-500 hover:bg-gray-600 text-white px-3 py-1 rounded text-sm transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      // Display Mode
                      <>
                        <div className="flex-1">
                          <h3 className="text-lg font-medium text-gray-900 dark:text-white">{user.name}</h3>
                          <div className="text-sm text-gray-500 dark:text-gray-400 mt-1 flex flex-col sm:flex-row gap-x-4">
                            <span>ID: {user.id}</span>
                            <span className="font-mono text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded">_id: {user._id}</span>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <button
                            onClick={() => startEdit(user)}
                            className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 font-medium transition-colors"
                          >
                            Edit
                          </button>
                          <button
                            onClick={() => deleteUser(user.id)}
                            className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-medium transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
