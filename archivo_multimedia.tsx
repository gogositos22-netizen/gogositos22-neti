import React, { useState, useRef } from 'react';
import { 
  Music, 
  Film, 
  UploadCloud, 
  Library, 
  Play, 
  Plus, 
  Image as ImageIcon,
  Search,
  Clapperboard,
  Headphones
} from 'lucide-react';

// Datos iniciales de ejemplo
const INITIAL_DATA = [
  {
    id: 1,
    type: 'movie',
    title: 'El Origen (Inception)',
    creator: 'Christopher Nolan',
    cover: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?auto=format&fit=crop&q=80&w=400',
    description: 'Un ladrón que roba secretos corporativos a través del uso de la tecnología de compartir sueños.',
    date: new Date().toLocaleDateString()
  },
  {
    id: 2,
    type: 'music',
    title: 'Midnight City',
    creator: 'M83',
    cover: 'https://images.unsplash.com/photo-1614613535308-eb5fbd3d2c17?auto=format&fit=crop&q=80&w=400',
    description: 'Sencillo principal del álbum Hurry Up, We\'re Dreaming.',
    date: new Date().toLocaleDateString()
  },
  {
    id: 3,
    type: 'movie',
    title: 'Interestelar',
    creator: 'Christopher Nolan',
    cover: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=400',
    description: 'Un equipo de exploradores viaja a través de un agujero de gusano en el espacio.',
    date: new Date().toLocaleDateString()
  },
  {
    id: 4,
    type: 'music',
    title: 'Lo-Fi Chill Beats',
    creator: 'Varios Artistas',
    cover: 'https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&q=80&w=400',
    description: 'Música relajante para estudiar o trabajar.',
    date: new Date().toLocaleDateString()
  }
];

export default function MediaArchiveApp() {
  const [items, setItems] = useState(INITIAL_DATA);
  const [activeTab, setActiveTab] = useState('library'); // 'library', 'music', 'movies', 'upload'
  const [searchQuery, setSearchQuery] = useState('');

  // Estados para el formulario de subida
  const [uploadData, setUploadData] = useState({
    title: '',
    type: 'music',
    creator: '',
    description: '',
    cover: null
  });
  const [previewImage, setPreviewImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchQuery('');
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Usamos FileReader para mostrar una vista previa de la imagen localmente
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result);
        setUploadData({ ...uploadData, cover: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUploadSubmit = (e) => {
    e.preventDefault();
    const newItem = {
      id: Date.now(),
      ...uploadData,
      cover: uploadData.cover || 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400', // Imagen por defecto
      date: new Date().toLocaleDateString()
    };

    setItems([newItem, ...items]);
    
    // Resetear formulario y volver a la biblioteca
    setUploadData({ title: '', type: 'music', creator: '', description: '', cover: null });
    setPreviewImage(null);
    setActiveTab('library');
  };

  const filteredItems = items.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.creator.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (activeTab === 'music') return item.type === 'music' && matchesSearch;
    if (activeTab === 'movies') return item.type === 'movie' && matchesSearch;
    return matchesSearch; // Para 'library'
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans">
      {/* Sidebar / Navegación */}
      <nav className="fixed top-0 w-full bg-slate-900 border-b border-slate-800 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo de la Web */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleTabChange('library')}>
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/20">
                <Play className="w-5 h-5 text-white fill-white" />
              </div>
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">
                MediaVault
              </span>
            </div>

            {/* Menú de Navegación Desktop */}
            <div className="hidden md:flex space-x-1">
              <NavButton 
                active={activeTab === 'library'} 
                onClick={() => handleTabChange('library')} 
                icon={<Library size={18} />} 
                text="Mi Biblioteca" 
              />
              <NavButton 
                active={activeTab === 'music'} 
                onClick={() => handleTabChange('music')} 
                icon={<Headphones size={18} />} 
                text="Música" 
              />
              <NavButton 
                active={activeTab === 'movies'} 
                onClick={() => handleTabChange('movies')} 
                icon={<Clapperboard size={18} />} 
                text="Películas" 
              />
            </div>

            {/* Botón de Subir */}
            <div>
              <button 
                onClick={() => handleTabChange('upload')}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-lg shadow-indigo-600/20"
              >
                <UploadCloud size={18} />
                <span className="hidden sm:inline">Subir Archivo</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Menú de Navegación Móvil */}
      <div className="md:hidden fixed bottom-0 w-full bg-slate-900 border-t border-slate-800 z-50 px-4 py-3 flex justify-around">
        <MobileNavBtn active={activeTab === 'library'} onClick={() => handleTabChange('library')} icon={<Library size={24} />} />
        <MobileNavBtn active={activeTab === 'music'} onClick={() => handleTabChange('music')} icon={<Headphones size={24} />} />
        <MobileNavBtn active={activeTab === 'movies'} onClick={() => handleTabChange('movies')} icon={<Clapperboard size={24} />} />
      </div>

      {/* Contenido Principal */}
      <main className="pt-24 pb-20 md:pb-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-screen">
        
        {activeTab !== 'upload' ? (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Cabecera de Sección y Búsqueda */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                {activeTab === 'library' && <><Library className="text-indigo-400" /> Toda tu colección</>}
                {activeTab === 'music' && <><Headphones className="text-purple-400" /> Tu Música</>}
                {activeTab === 'movies' && <><Clapperboard className="text-blue-400" /> Tus Películas</>}
              </h1>
              
              <div className="relative w-full sm:w-72">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Search size={18} className="text-slate-400" />
                </div>
                <input
                  type="text"
                  placeholder="Buscar por título o autor..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="block w-full pl-10 pr-3 py-2 border border-slate-700 rounded-lg leading-5 bg-slate-800 text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
                />
              </div>
            </div>

            {/* Grid de Contenido */}
            {filteredItems.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredItems.map((item) => (
                  <MediaCard key={item.id} item={item} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-slate-900/50 rounded-2xl border border-slate-800 border-dashed">
                <Library size={48} className="mx-auto text-slate-600 mb-4" />
                <h3 className="text-lg font-medium text-slate-300">No se encontraron archivos</h3>
                <p className="text-slate-500 mt-2">Intenta con otra búsqueda o sube un nuevo archivo.</p>
                <button 
                  onClick={() => handleTabChange('upload')}
                  className="mt-6 text-indigo-400 hover:text-indigo-300 font-medium flex items-center gap-2 mx-auto"
                >
                  <Plus size={18} /> Subir ahora
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Formulario de Subida */
          <div className="max-w-2xl mx-auto bg-slate-900 p-6 md:p-8 rounded-2xl border border-slate-800 shadow-xl animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-indigo-500/10 text-indigo-400 rounded-xl">
                <UploadCloud size={28} />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white">Subir a la Bóveda</h2>
                <p className="text-slate-400 text-sm">Archiva tus pistas musicales y películas favoritas.</p>
              </div>
            </div>

            <form onSubmit={handleUploadSubmit} className="space-y-6">
              
              {/* Selector de Tipo (Logos interactivos) */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setUploadData({...uploadData, type: 'music'})}
                  className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${
                    uploadData.type === 'music' 
                    ? 'border-indigo-500 bg-indigo-500/10 text-indigo-400' 
                    : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <Headphones size={36} className="mb-2" />
                  <span className="font-semibold">Música</span>
                </button>
                <button
                  type="button"
                  onClick={() => setUploadData({...uploadData, type: 'movie'})}
                  className={`flex flex-col items-center justify-center p-6 rounded-xl border-2 transition-all ${
                    uploadData.type === 'movie' 
                    ? 'border-blue-500 bg-blue-500/10 text-blue-400' 
                    : 'border-slate-700 bg-slate-800 text-slate-400 hover:border-slate-600'
                  }`}
                >
                  <Clapperboard size={36} className="mb-2" />
                  <span className="font-semibold">Película</span>
                </button>
              </div>

              {/* Título y Autor */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">Título del archivo *</label>
                  <input
                    required
                    type="text"
                    value={uploadData.title}
                    onChange={(e) => setUploadData({...uploadData, title: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder="Ej. Interestelar"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-400 mb-2">
                    {uploadData.type === 'music' ? 'Artista / Banda *' : 'Director / Estudio *'}
                  </label>
                  <input
                    required
                    type="text"
                    value={uploadData.creator}
                    onChange={(e) => setUploadData({...uploadData, creator: e.target.value})}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2.5 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all"
                    placeholder={uploadData.type === 'music' ? 'Ej. Daft Punk' : 'Ej. Stanley Kubrick'}
                  />
                </div>
              </div>

              {/* Descripción */}
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Descripción o Notas</label>
                <textarea
                  rows="3"
                  value={uploadData.description}
                  onChange={(e) => setUploadData({...uploadData, description: e.target.value})}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-2 text-white focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition-all resize-none"
                  placeholder="Añade detalles, sinopsis o notas personales..."
                ></textarea>
              </div>

              {/* Subida de Imagen de Portada */}
              <div>
                <label className="block text-sm font-medium text-slate-400 mb-2">Logo / Imagen de Portada</label>
                <div 
                  className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-slate-700 border-dashed rounded-xl bg-slate-950 hover:bg-slate-900 transition-colors cursor-pointer relative overflow-hidden"
                  onClick={() => fileInputRef.current.click()}
                >
                  {previewImage ? (
                    <div className="absolute inset-0 w-full h-full">
                      <img src={previewImage} alt="Preview" className="w-full h-full object-cover opacity-60" />
                      <div className="absolute inset-0 flex items-center justify-center bg-slate-950/50">
                        <span className="text-white font-medium flex items-center gap-2 backdrop-blur-sm bg-black/30 px-4 py-2 rounded-lg">
                          <ImageIcon size={18}/> Cambiar imagen
                        </span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-1 text-center">
                      <ImageIcon className="mx-auto h-12 w-12 text-slate-500" />
                      <div className="flex text-sm text-slate-400 justify-center">
                        <span className="relative cursor-pointer bg-transparent rounded-md font-medium text-indigo-400 hover:text-indigo-300 focus-within:outline-none">
                          <span>Sube un archivo</span>
                        </span>
                        <p className="pl-1">o arrastra y suelta</p>
                      </div>
                      <p className="text-xs text-slate-500">PNG, JPG, GIF hasta 10MB</p>
                    </div>
                  )}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </div>
              </div>

              {/* Botones de Acción */}
              <div className="flex gap-4 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => handleTabChange('library')}
                  className="flex-1 px-4 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-medium transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium shadow-lg shadow-indigo-600/30 transition-all flex justify-center items-center gap-2"
                >
                  <UploadCloud size={20} />
                  Guardar en Archivo
                </button>
              </div>

            </form>
          </div>
        )}
      </main>
    </div>
  );
}

// Componentes Secundarios

function NavButton({ active, onClick, icon, text }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
        active 
          ? 'bg-slate-800 text-white shadow-inner' 
          : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
      }`}
    >
      {icon}
      {text}
    </button>
  );
}

function MobileNavBtn({ active, onClick, icon }) {
  return (
    <button
      onClick={onClick}
      className={`p-3 rounded-xl transition-all ${
        active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30' : 'text-slate-500 hover:text-slate-300'
      }`}
    >
      {icon}
    </button>
  );
}

function MediaCard({ item }) {
  const isMusic = item.type === 'music';
  
  return (
    <div className="group bg-slate-900 rounded-2xl overflow-hidden border border-slate-800 hover:border-slate-700 transition-all hover:shadow-xl hover:shadow-indigo-500/5 cursor-pointer flex flex-col">
      {/* Portada */}
      <div className="relative aspect-square overflow-hidden bg-slate-800">
        <img 
          src={item.cover} 
          alt={`Portada de ${item.title}`} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Overlay con gradiente y botón de play */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300 border border-white/20">
            <Play className="text-white w-6 h-6 ml-1" />
          </div>
        </div>
        
        {/* Logo / Badge del tipo (Música o Película) */}
        <div className="absolute top-3 right-3 bg-slate-900/80 backdrop-blur-md px-2.5 py-1.5 rounded-lg border border-slate-700/50 flex items-center gap-1.5">
          {isMusic ? <Headphones size={14} className="text-purple-400" /> : <Clapperboard size={14} className="text-blue-400" />}
          <span className="text-xs font-semibold text-slate-200 uppercase tracking-wider">
            {isMusic ? 'Música' : 'Cine'}
          </span>
        </div>
      </div>

      {/* Info del Archivo */}
      <div className="p-5 flex-1 flex flex-col">
        <h3 className="text-lg font-bold text-white leading-tight mb-1 group-hover:text-indigo-400 transition-colors line-clamp-1">
          {item.title}
        </h3>
        <p className="text-sm font-medium text-indigo-400/80 mb-3 line-clamp-1">
          {item.creator}
        </p>
        <p className="text-sm text-slate-400 line-clamp-2 mb-4 flex-1">
          {item.description}
        </p>
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-800/50">
          <span className="text-xs text-slate-500 font-medium">{item.date}</span>
          <button className="text-slate-400 hover:text-white transition-colors">
             <Plus size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}