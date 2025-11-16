import React from 'react';
import type { Page } from '../types';
import { DiscoverIcon } from '../components/Icons';

interface UserManagementPageProps {
  setActivePage: (page: Page) => void;
}

const MOCK_USERS_DATA = [
  { id: 1, username: 'js_movie14', avatar: 'https://picsum.photos/id/1011/100/100', joinDate: '2023-01-15', status: 'active' },
  { id: 2, username: 'naturelover', avatar: 'https://picsum.photos/id/1012/100/100', joinDate: '2023-02-20', status: 'active' },
  { id: 3, username: 'carguy', avatar: 'https://picsum.photos/id/1025/100/100', joinDate: '2023-03-01', status: 'suspended' },
  { id: 4, username: 'foodfanatic', avatar: 'https://picsum.photos/id/1005/100/100', joinDate: '2023-04-10', status: 'active' },
  { id: 5, username: 'travelbug', avatar: 'https://picsum.photos/id/1015/100/100', joinDate: '2023-05-22', status: 'active' },
];


const UserManagementPage: React.FC<UserManagementPageProps> = ({ setActivePage }) => {
    return (
        <div className="bg-black text-white h-full overflow-y-auto">
            <header className="p-4 flex items-center sticky top-0 bg-black z-10 border-b border-gray-800">
                <button onClick={() => setActivePage('Profile')} className="w-10 h-10 flex items-center justify-center text-2xl font-light">
                    &lt;
                </button>
                <h1 className="font-bold text-lg text-center flex-1 -ml-10">Gestion des utilisateurs</h1>
            </header>

            <div className="p-4">
                 <div className="relative mb-4">
                    <input
                        type="text"
                        placeholder="Rechercher un utilisateur..."
                        className="w-full bg-gray-800 text-white placeholder-gray-400 rounded-lg py-2 pl-10 pr-4 focus:outline-none"
                    />
                    <div className="absolute left-3 top-1/2 -translate-y-1/2">
                        <DiscoverIcon className="w-5 h-5 text-gray-400" />
                    </div>
                </div>

                <div className="space-y-3">
                    {MOCK_USERS_DATA.map(user => (
                        <div key={user.id} className="bg-gray-800 p-3 rounded-lg flex items-center space-x-4">
                            <img src={user.avatar} alt={user.username} className="w-12 h-12 rounded-full" />
                            <div className="flex-1">
                                <p className="font-bold">@{user.username}</p>
                                <p className="text-sm text-gray-400">Inscrit le: {user.joinDate}</p>
                            </div>
                            <div className="flex items-center space-x-2">
                                {user.status === 'active' ? (
                                    <button className="bg-yellow-500 hover:bg-yellow-600 text-white text-xs font-bold py-1 px-2 rounded">
                                        Suspendre
                                    </button>
                                ) : (
                                     <button className="bg-green-500 hover:bg-green-600 text-white text-xs font-bold py-1 px-2 rounded">
                                        Réactiver
                                    </button>
                                )}
                                <button className="bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold py-1 px-2 rounded">
                                    Supprimer
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default UserManagementPage;
