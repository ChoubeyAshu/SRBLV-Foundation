
import React, { useState } from 'react';
import { useNavigate, Routes, Route, Link, useLocation, Navigate } from 'react-router-dom';
import { useCMS } from '../../App';
import { 
  LayoutDashboard, 
  Settings, 
  Image as ImageIcon, 
  BookOpen, 
  Target, 
  LogOut, 
  Menu,
  Save,
  Trash2,
  Plus,
  Upload,
  Code
} from 'lucide-react';

// --- Sub-Components ---
const DashboardOverview: React.FC = () => {
  const { data } = useCMS();
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border dark:border-slate-700">
          <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Total Programs</div>
          <div className="text-3xl font-black text-purple-600">{data.programs.length}</div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border dark:border-slate-700">
          <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Blog Posts</div>
          <div className="text-3xl font-black text-amber-500">{data.blog.length}</div>
        </div>
        <div className="bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-sm border dark:border-slate-700">
          <div className="text-slate-500 text-sm font-bold uppercase tracking-wider mb-2">Gallery Assets</div>
          <div className="text-3xl font-black text-teal-500">{data.gallery.length}</div>
        </div>
      </div>
      
      <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border dark:border-slate-700">
        <h3 className="text-xl font-bold mb-6 dark:text-white">System Status</h3>
        <p className="text-slate-500">CMS Version 1.0.0 - Developed for Shri SRLBV Foundation.</p>
        <p className="text-slate-400 text-xs mt-4 flex items-center">
          <Code size={12} className="mr-1" /> Dev Credit: Ashutosh Choubey
        </p>
      </div>
    </div>
  );
};

const SettingsEditor: React.FC = () => {
  const { data, updateData } = useCMS();
  const [formData, setFormData] = useState(data.settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateData({ settings: formData });
    alert('Settings Saved Locally!');
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl space-y-8 bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border dark:border-slate-700">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-xl font-bold dark:text-white">Global Site Settings</h3>
        <div className="flex items-center space-x-4">
          <div className="text-right">
             <p className="text-xs text-slate-500 font-bold uppercase">Logo Preview</p>
          </div>
          <div className="w-12 h-12 bg-slate-100 dark:bg-slate-900 rounded-lg flex items-center justify-center border dark:border-slate-700 overflow-hidden">
             {formData.logoUrl ? (
               <img src={formData.logoUrl} alt="Preview" className="w-full h-full object-contain" />
             ) : (
               <span className="text-xs text-slate-400">None</span>
             )}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Logo URL</label>
          <div className="flex space-x-2">
            <input 
              type="text" 
              placeholder="https://example.com/logo.png"
              value={formData.logoUrl}
              onChange={(e) => setFormData({...formData, logoUrl: e.target.value})}
              className="flex-grow bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white"
            />
          </div>
          <p className="text-[10px] text-slate-500 mt-1">Changing this URL will update the logo across the entire website instantly.</p>
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Foundation Name</label>
          <input 
            type="text" 
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Tagline</label>
          <input 
            type="text" 
            value={formData.tagline}
            onChange={(e) => setFormData({...formData, tagline: e.target.value})}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Public Email</label>
          <input 
            type="email" 
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Phone</label>
          <input 
            type="text" 
            value={formData.phone}
            onChange={(e) => setFormData({...formData, phone: e.target.value})}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-slate-600 dark:text-slate-400 mb-2">Address</label>
          <textarea 
            rows={3}
            value={formData.address}
            onChange={(e) => setFormData({...formData, address: e.target.value})}
            className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg p-3 dark:text-white"
          ></textarea>
        </div>
      </div>
      <div className="pt-6 border-t dark:border-slate-700">
        <button type="submit" className="flex items-center space-x-2 px-6 py-3 bg-purple-600 text-white rounded-xl font-bold hover:bg-purple-700 transition">
          <Save size={18} />
          <span>Save Changes</span>
        </button>
      </div>
    </form>
  );
};

const ContentManager: React.FC<{ type: 'programs' | 'blog' | 'gallery' }> = ({ type }) => {
  const { data, updateData } = useCMS();
  const items = data[type] as any[];

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure?')) {
      const filtered = items.filter(i => i.id !== id);
      updateData({ [type]: filtered });
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-2xl font-bold dark:text-white capitalize">{type} Management</h3>
        <button className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg font-bold hover:bg-green-700 transition">
          <Plus size={18} />
          <span>Add New</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(item => (
          <div key={item.id} className="bg-white dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm border dark:border-slate-700 flex flex-col h-full">
            <img src={item.image || item.url} className="h-40 w-full object-cover" />
            <div className="p-4 flex-grow">
              <h4 className="font-bold mb-2 dark:text-white truncate">{item.title || item.caption}</h4>
              <p className="text-slate-500 text-xs line-clamp-2">{item.description || item.excerpt || 'No description provided'}</p>
            </div>
            <div className="p-4 border-t dark:border-slate-700 flex justify-end space-x-3">
              <button className="p-2 text-slate-400 hover:text-purple-600"><Settings size={18} /></button>
              <button onClick={() => handleDelete(item.id)} className="p-2 text-slate-400 hover:text-red-600"><Trash2 size={18} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { data, theme, toggleTheme } = useCMS();

  const handleLogout = () => {
    localStorage.removeItem('srlbv_auth');
    navigate('/admin/login');
  };

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Programs', path: '/admin/programs', icon: <Target size={20} /> },
    { name: 'Blog', path: '/admin/blog', icon: <BookOpen size={20} /> },
    { name: 'Gallery', path: '/admin/gallery', icon: <ImageIcon size={20} /> },
    { name: 'Settings', path: '/admin/settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-slate-100 dark:bg-slate-900 overflow-hidden">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-slate-800 border-r dark:border-slate-700 flex flex-col hidden lg:flex">
        <div className="p-6 border-b dark:border-slate-700">
          <div className="flex items-center space-x-3">
            {data.settings.logoUrl ? (
               <img src={data.settings.logoUrl} alt="Logo" className="w-10 h-10 object-contain rounded-lg bg-slate-100 dark:bg-slate-900 p-1" />
            ) : (
               <div className="w-10 h-10 bg-purple-600 rounded-lg flex items-center justify-center text-white font-bold">S</div>
            )}
            <span className="font-bold text-lg dark:text-white">Admin Portal</span>
          </div>
        </div>
        <nav className="flex-grow p-4 space-y-2">
          {menuItems.map(item => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition font-medium ${
                location.pathname === item.path ? 'bg-purple-600 text-white' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50'
              }`}
            >
              {item.icon}
              <span>{item.name}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t dark:border-slate-700 space-y-2">
           <button 
            onClick={toggleTheme}
            className="w-full flex items-center space-x-3 px-4 py-3 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-700/50 rounded-xl transition"
          >
            {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
          </button>
          <button 
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition"
          >
            <LogOut size={20} />
            <span>Logout</span>
          </button>
          <div className="px-4 py-2 text-[10px] text-slate-400 text-center border-t dark:border-slate-700 pt-4 mt-2">
            Developed by Ashutosh Choubey
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white dark:bg-slate-800 border-b dark:border-slate-700 flex items-center justify-between px-8 shrink-0">
          <div className="lg:hidden flex items-center space-x-4">
             <div className="w-8 h-8 bg-purple-600 rounded-md flex items-center justify-center text-white font-bold">S</div>
             <Menu size={24} className="dark:text-white cursor-pointer" />
          </div>
          <div className="flex-grow"></div>
          <div className="flex items-center space-x-4">
             <div className="text-right hidden sm:block">
                <div className="text-sm font-bold dark:text-white">Admin User</div>
                <div className="text-[10px] text-slate-400 uppercase tracking-widest">Administrator</div>
             </div>
             <div className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                <img src="https://picsum.photos/seed/admin/200" alt="Profile" />
             </div>
          </div>
        </header>

        {/* Dynamic Route Content */}
        <div className="flex-grow overflow-y-auto p-8">
           <Routes>
              <Route path="/dashboard" element={<DashboardOverview />} />
              <Route path="/programs" element={<ContentManager type="programs" />} />
              <Route path="/blog" element={<ContentManager type="blog" />} />
              <Route path="/gallery" element={<ContentManager type="gallery" />} />
              <Route path="/settings" element={<SettingsEditor />} />
              <Route path="*" element={<Navigate to="/admin/dashboard" />} />
           </Routes>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
