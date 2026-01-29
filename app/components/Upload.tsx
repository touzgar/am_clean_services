'use client';

import { useEffect, useState, ChangeEvent } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/lib/authStore';

interface MediaItem {
  id: number;
  type: 'image' | 'video';
  url: string;
  createdAt: string;
  durationSeconds?: number;
}

export default function UploadPage() {
  const router = useRouter();
  const { logout } = useAuthStore();
  const [uploadStatus, setUploadStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [mediaList, setMediaList] = useState<MediaItem[]>([]);
  const [checking, setChecking] = useState(true);
  const [deleteModal, setDeleteModal] = useState<{ show: boolean; id: number | null }>({ show: false, id: null });
  const [mediaFilter, setMediaFilter] = useState<'all' | 'image' | 'video'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  
  // Filter and paginate media
  const filteredMedia = mediaList.filter(m => mediaFilter === 'all' ? true : m.type === mediaFilter);
  const totalPages = Math.ceil(filteredMedia.length / itemsPerPage);
  const paginatedMedia = filteredMedia.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  // Check authentication on mount
  useEffect(() => {
    const authToken = localStorage.getItem('token');
    if (!authToken) {
      router.push('/login');
    } else {
      setChecking(false);
      loadMedia();
    }
  }, [router]);

  const loadMedia = async () => {
    try {
      const token = localStorage.getItem('token');
      // Call internal Next.js API route
      const response = await fetch('/api/media', {
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (!response.ok) throw new Error('Failed to load media');

      const data = await response.json();
      setMediaList(data.media || []);
    } catch (error) {
      console.error('Failed to load media:', error);
      setUploadStatus('Failed to load media');
    }
  };

  const handleImageUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setUploadStatus('');

    try {
      const token = localStorage.getItem('token');
      const formData = new FormData();
      formData.append('file', file);
      formData.append('type', 'image');

      const response = await fetch('/api/media', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        },
        body: formData
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Upload failed');
      }

      setUploadStatus('✅ Image uploaded successfully!');
      await loadMedia();
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      setUploadStatus(`❌ Upload failed: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleVideoUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setLoading(true);
    setUploadStatus('');


    try {
      // Check video duration
      const video = document.createElement('video');
      const objectUrl = URL.createObjectURL(file);
      
      video.onloadedmetadata = async () => {
        const duration = Math.round(video.duration);
        URL.revokeObjectURL(objectUrl);

        if (duration > 120) {
          setUploadStatus('❌ Video must be 120 seconds or less (yours is ' + duration + 's)');
          setLoading(false);
          return;
        }

        try {
          const token = localStorage.getItem('token');
          const formData = new FormData();
          formData.append('file', file);
          formData.append('type', 'video');
          formData.append('duration', duration.toString());

          const response = await fetch('/api/media', {
            method: 'POST',
            headers: {
              'Authorization': `Bearer ${token}`
            },
            body: formData
          });

          if (!response.ok) {
            const data = await response.json();
            throw new Error(data.error || 'Upload failed');
          }

          setUploadStatus('✅ Video uploaded successfully!');
          await loadMedia();
        } catch (error) {
          const message = error instanceof Error ? error.message : 'Unknown error';
          setUploadStatus(`❌ Upload failed: ${message}`);
        } finally {
          setLoading(false);
        }
      };

      video.src = objectUrl;
    } catch (error) {
      setUploadStatus('❌ Error processing video');
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [mediaFilter]);

  const handleHomeClick = () => {
    router.push('/');
  };

  const handleDeleteMedia = async (id: number) => {
    try {
      const token = localStorage.getItem('token');

      const response = await fetch(`/api/media`, {
        method: 'DELETE',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id })
      });

      if (!response.ok) throw new Error('Delete failed');

      setDeleteModal({ show: false, id: null });
      await loadMedia();
      setUploadStatus('✅ Media deleted successfully');
      setTimeout(() => setUploadStatus(''), 3000);
    } catch (error) {
      setUploadStatus('❌ Delete failed');
    }
  };

  if (checking) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Upload Interface</h1>
          <div className="flex gap-4">
            <button
              onClick={handleHomeClick}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition"
            >
              ← Back to Home
            </button>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Upload Section */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-3xl font-bold text-gray-900">📤 Upload Media</h2>
            <div className="flex-1 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"></div>
          </div>

          {uploadStatus && (
            <div className={`mb-6 p-4 rounded-xl backdrop-blur-sm border-l-4 ${
              uploadStatus.includes('✅') 
                ? 'bg-green-100/50 text-green-700 border-green-400' 
                : 'bg-red-100/50 text-red-700 border-red-400'
            }`}>
              {uploadStatus}
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-8">
            {/* Image Upload */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl blur-xl opacity-25 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border border-blue-100 hover:border-blue-300 transition">
                <div className="text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition duration-300">📷</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Upload Image</h3>
                  <p className="text-gray-600 text-sm mb-6">PNG, JPG, GIF - Haute qualité</p>
                  <label className="flex items-center justify-center w-full px-6 py-4 border-2 border-dashed border-blue-300 rounded-xl cursor-pointer hover:border-blue-500 hover:bg-blue-100/50 transition group/upload">
                    <div className="text-center">
                      <p className="text-blue-600 font-semibold group-hover/upload:text-blue-700">Cliquez ou glissez</p>
                      <p className="text-gray-500 text-xs">votre image ici</p>
                    </div>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={loading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Video Upload */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl blur-xl opacity-25 group-hover:opacity-100 transition duration-300"></div>
              <div className="relative bg-gradient-to-br from-green-50 to-white rounded-2xl p-8 border border-green-100 hover:border-green-300 transition">
                <div className="text-center">
                  <div className="text-6xl mb-4 group-hover:scale-110 transition duration-300">🎬</div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">Upload Vidéo</h3>
                  <p className="text-gray-600 text-sm mb-6">MP4, WebM - Max 120 sec</p>
                  <label className="flex items-center justify-center w-full px-6 py-4 border-2 border-dashed border-green-300 rounded-xl cursor-pointer hover:border-green-500 hover:bg-green-100/50 transition group/upload">
                    <div className="text-center">
                      <p className="text-green-600 font-semibold group-hover/upload:text-green-700">Cliquez ou glissez</p>
                      <p className="text-gray-500 text-xs">votre vidéo ici</p>
                    </div>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={handleVideoUpload}
                      disabled={loading}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>
            </div>
          </div>

          {loading && (
            <div className="mt-6 flex items-center justify-center gap-2 text-blue-600">
              <div className="animate-spin">⏳</div>
              <p className="font-semibold">Upload en cours...</p>
            </div>
          )}
        </div>

        {/* Media List */}
        <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center gap-3 mb-8">
            <h2 className="text-3xl font-bold text-gray-900">📁 Médias Uploadés</h2>
            <div className="flex-1 h-1 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 rounded-full"></div>
            <span className="text-sm font-semibold text-gray-600 bg-gray-200 px-3 py-1 rounded-full">{filteredMedia.length}</span>
          </div>

          {/* Filter buttons */}
          {mediaList.length > 0 && (
            <div className="flex gap-3 mb-8 justify-center flex-wrap">
              {(['all', 'image', 'video'] as const).map((f) => (
                <button
                  key={f}
                  onClick={() => setMediaFilter(f)}
                  className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 ${
                    mediaFilter === f
                      ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-white shadow-lg scale-105'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  {f === 'all' ? '📸 Tous' : f === 'image' ? '🖼️ Images' : '🎬 Vidéos'}
                </button>
              ))}
            </div>
          )}

          {filteredMedia.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">📭</div>
              <p className="text-gray-500 text-lg font-semibold">
                {mediaList.length === 0 ? 'Aucun média uploadé pour le moment' : 'Aucun média trouvé pour ce filtre'}
              </p>
              <p className="text-gray-400 mt-2">Commencez par uploader une image ou une vidéo</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {paginatedMedia.map((media) => (
                <div key={media.id} className="group relative rounded-2xl overflow-hidden border border-gray-200 hover:border-amber-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                  {/* Background gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-500/0 to-orange-500/0 group-hover:from-amber-500/10 group-hover:to-orange-500/10 transition-all duration-300 z-10 pointer-events-none"></div>
                  
                  {/* Media */}
                  <div className="relative h-56 overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                    {media.type === 'image' ? (
                      <img src={media.url} alt="Uploaded" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    ) : (
                      <video src={media.url} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
                    )}
                    {/* Play icon for videos */}
                    {media.type === 'video' && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/30 transition-all duration-300">
                        <div className="text-5xl opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-75 group-hover:scale-100">▶️</div>
                      </div>
                    )}
                  </div>
                  
                  {/* Info */}
                  <div className="p-5 bg-white group-hover:bg-gray-50 transition-colors duration-300">
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-sm font-bold text-gray-900">
                        <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-blue-100 to-purple-100 text-gray-800">
                          {media.type === 'image' ? '🖼️ Image' : '🎬 Vidéo'}
                        </span>
                      </p>
                      {media.durationSeconds && (
                        <span className="text-xs font-semibold text-orange-600 bg-orange-100 px-2 py-1 rounded-lg">{media.durationSeconds}s</span>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mb-4 group-hover:text-gray-600 transition-colors">
                      {new Date(media.createdAt).toLocaleDateString('fr-FR', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    <button
                      onClick={() => setDeleteModal({ show: true, id: media.id })}
                      className="w-full bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-600 hover:to-pink-700 text-white px-3 py-2 rounded-lg transition-all duration-300 text-sm font-semibold hover:shadow-lg transform hover:scale-[1.02]"
                    >
                      🗑️ Supprimer
                    </button>
                  </div>
                </div>
              ))}
            </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-12">
                  <button
                    onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                    disabled={currentPage === 1}
                    className="px-6 py-2 bg-black text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition font-semibold"
                  >
                    ← Précédent
                  </button>
                  
                  <div className="flex items-center gap-3">
                    <span className="text-gray-600 font-semibold">Page</span>
                    <div className="flex gap-1">
                      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                        <button
                          key={page}
                          onClick={() => setCurrentPage(page)}
                          className={`w-10 h-10 rounded-lg font-bold transition-all ${
                            currentPage === page
                              ? 'bg-black text-white shadow-lg scale-110'
                              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                          }`}
                        >
                          {page}
                        </button>
                      ))}
                    </div>
                    <span className="text-gray-600 font-semibold">/ {totalPages}</span>
                  </div>

                  <button
                    onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                    disabled={currentPage === totalPages}
                    className="px-6 py-2 bg-black text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition font-semibold"
                  >
                    Suivant →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModal.show && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm mx-auto">
            <div className="text-center">
              <div className="text-6xl mb-4">🗑️</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">Delete Media?</h3>
              <p className="text-gray-600 mb-6">
                This action cannot be undone. Are you sure you want to delete this media?
              </p>
              
              <div className="flex gap-4">
                <button
                  onClick={() => setDeleteModal({ show: false, id: null })}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-900 rounded-lg font-semibold hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
                <button
                  onClick={() => deleteModal.id && handleDeleteMedia(deleteModal.id)}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition"
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
