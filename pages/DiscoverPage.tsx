
import React, { useState } from 'react';
import { DiscoverIcon } from '../components/Icons';

const MOCK_CATEGORIES = ['Tout', 'Divertissement', 'Sports', 'Anime et comics', 'Jeux'];

const MOCK_VIDEOS = [
  { id: 1, image: 'https://picsum.photos/seed/discover1/400/600', views: '817.7K', user: 'Emma I...', caption: 'The Devil is a liar 😂 #emmaifeanyi' },
  { id: 2, image: 'https://picsum.photos/seed/discover2/400/600', views: '62.2K', user: 'La joie co...', caption: 'Nouveau son Afassa 😂😂😂@Régie Boyz\'...' },
  { id: 3, image: 'https://picsum.photos/seed/discover3/400/600', views: '7.1M', user: 'SIDI & 501', caption: '😂😂😂😂😂' },
  { id: 4, image: 'https://picsum.photos/seed/discover4/400/600', views: '101.2K', user: 'MOLLY...', caption: 'Difficilement il arrive a arrêter femme enceinte ...' },
  { id: 5, image: 'https://picsum.photos/seed/discover5/400/600', views: '45.3K', user: 'User Five', caption: 'Cool video here' },
  { id: 6, image: 'https://picsum.photos/seed/discover6/400/600', views: '1.2M', user: 'User Six', caption: 'Another one' },
];

const DiscoverPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredVideos = MOCK_VIDEOS.filter(video =>
    video.caption.toLowerCase().includes(searchQuery.toLowerCase()) ||
    video.user.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-black text-white h-full overflow-y-auto">
      <div className="p-4 sticky top-0 bg-black z-10">
        <div className="relative">
          <input
            type="text"
            placeholder="Découvre de nouveaux sujets"
            className="w-full bg-gray-800 text-white placeholder-gray-400 rounded-lg py-2 pl-10 pr-4 focus:outline-none"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            <DiscoverIcon className="w-5 h-5 text-gray-400" />
          </div>
        </div>
      </div>

      <div className="px-4 pb-2">
        <div className="flex space-x-3 overflow-x-auto whitespace-nowrap scrollbar-hide">
          {MOCK_CATEGORIES.map((category, index) => (
            <button
              key={category}
              className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                index === 0 ? 'bg-gray-200 text-black' : 'bg-gray-800 text-white'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-1 p-1">
        {filteredVideos.map(video => (
          <div key={video.id} className="relative aspect-[9/14]">
            <img src={video.image} alt={video.caption} className="w-full h-full object-cover rounded-sm" />
            <div className="absolute bottom-0 left-0 p-2 text-white bg-gradient-to-t from-black/60 to-transparent w-full">
              <p className="text-sm font-semibold truncate">{video.caption}</p>
              <div className="flex items-center mt-1">
                <img src={`https://picsum.photos/seed/${video.user}/24/24`} className="w-5 h-5 rounded-full mr-2" />
                <span className="text-xs truncate">{video.user}</span>
                <span className="text-xs ml-auto font-bold">{video.views}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DiscoverPage;
