import { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../../store/useStore';
import type { Service, TeamMember, GalleryItem, Testimonial } from '../../store/useStore';
import {
  Settings, Users, Scissors, Image, MessageSquare, LogOut, ChevronRight,
  Plus, Trash2, Edit3, Save, Star
} from 'lucide-react';

type Tab = 'overview' | 'salon' | 'services' | 'team' | 'gallery' | 'testimonials';

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  { id: 'overview', label: 'Overview', icon: <Settings size={16} /> },
  { id: 'salon', label: 'Salon Info', icon: <Settings size={16} /> },
  { id: 'services', label: 'Services', icon: <Scissors size={16} /> },
  { id: 'team', label: 'Team', icon: <Users size={16} /> },
  { id: 'gallery', label: 'Gallery', icon: <Image size={16} /> },
  { id: 'testimonials', label: 'Reviews', icon: <MessageSquare size={16} /> },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('overview');
  const { adminLogout } = useStore();

  return (
    <main className="min-h-screen pt-20 bg-[#F5F0E8]">
      <div className="max-w-7xl mx-auto px-4 lg:px-10 py-10">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-display font-semibold text-[#1A1A1A]"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              Admin Dashboard
            </h1>
            <p className="text-sm text-[#1A1A1A]/50">Manage your Uzuri Salon content</p>
          </div>
          <button
            onClick={adminLogout}
            className="flex items-center gap-2 px-4 py-2.5 text-sm text-[#1A1A1A]/60 border border-[#1A1A1A]/20 rounded-sm hover:bg-[#1A1A1A] hover:text-white transition-all"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <nav className="bg-white rounded-sm border border-[#C9A96E]/15 overflow-hidden" aria-label="Admin navigation">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center justify-between px-4 py-3.5 text-sm transition-all ${
                    activeTab === tab.id
                      ? 'bg-[#1A1A1A] text-white'
                      : 'text-[#1A1A1A]/60 hover:bg-[#F5F0E8] hover:text-[#1A1A1A]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </div>
                  <ChevronRight size={14} className="opacity-50" />
                </button>
              ))}
            </nav>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-4">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'overview' && <OverviewTab />}
              {activeTab === 'salon' && <SalonInfoTab />}
              {activeTab === 'services' && <ServicesTab />}
              {activeTab === 'team' && <TeamTab />}
              {activeTab === 'gallery' && <GalleryTab />}
              {activeTab === 'testimonials' && <TestimonialsTab />}
            </motion.div>
          </div>
        </div>
      </div>
    </main>
  );
}

// ─── Overview ───────────────────────────────────────────────────────────────
function OverviewTab() {
  const { services, team, gallery, testimonials } = useStore();
  const stats = [
    { label: 'Services', value: services.length, color: 'bg-[#C9A96E]' },
    { label: 'Team Members', value: team.length, color: 'bg-[#1A1A1A]' },
    { label: 'Gallery Items', value: gallery.length, color: 'bg-[#C27B55]' },
    { label: 'Testimonials', value: testimonials.length, color: 'bg-[#8B7355]' },
  ];

  return (
    <div>
      <h2 className="text-xl font-semibold text-[#1A1A1A] mb-6">Content Overview</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-sm border border-[#C9A96E]/15 p-5">
            <div className={`w-8 h-1 ${stat.color} rounded mb-3`} />
            <p className="text-3xl font-bold text-[#1A1A1A] mb-1">{stat.value}</p>
            <p className="text-xs text-[#1A1A1A]/50 tracking-wide">{stat.label}</p>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-sm border border-[#C9A96E]/15 p-6">
        <h3 className="font-semibold text-[#1A1A1A] mb-4">Quick Tips</h3>
        <ul className="space-y-2 text-sm text-[#1A1A1A]/60">
          <li className="flex items-center gap-2"><ChevronRight size={14} className="text-[#C9A96E]" /> Use the tabs on the left to manage different content sections</li>
          <li className="flex items-center gap-2"><ChevronRight size={14} className="text-[#C9A96E]" /> All changes are saved automatically to browser storage</li>
          <li className="flex items-center gap-2"><ChevronRight size={14} className="text-[#C9A96E]" /> Gallery items: use direct image URLs for best results</li>
          <li className="flex items-center gap-2"><ChevronRight size={14} className="text-[#C9A96E]" /> Default admin password: uzuri2024</li>
        </ul>
      </div>
    </div>
  );
}

// ─── Salon Info ──────────────────────────────────────────────────────────────
function SalonInfoTab() {
  const { salonInfo, updateSalonInfo } = useStore();
  const [form, setForm] = useState({ ...salonInfo });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    updateSalonInfo(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-white rounded-sm border border-[#C9A96E]/15 p-6">
      <h2 className="text-xl font-semibold text-[#1A1A1A] mb-6">Salon Information</h2>
      <div className="space-y-5">
        <div>
          <label className="label-admin">Tagline</label>
          <input type="text" value={form.tagline} onChange={e => setForm(f => ({ ...f, tagline: e.target.value }))} className="input-admin" />
        </div>
        <div>
          <label className="label-admin">Our Story</label>
          <textarea rows={4} value={form.story} onChange={e => setForm(f => ({ ...f, story: e.target.value }))} className="input-admin resize-none" />
        </div>
        <div>
          <label className="label-admin">Philosophy</label>
          <textarea rows={3} value={form.philosophy} onChange={e => setForm(f => ({ ...f, philosophy: e.target.value }))} className="input-admin resize-none" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-admin">Address</label>
            <input type="text" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))} className="input-admin" />
          </div>
          <div>
            <label className="label-admin">Phone</label>
            <input type="text" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} className="input-admin" />
          </div>
          <div>
            <label className="label-admin">Email</label>
            <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="input-admin" />
          </div>
        </div>
        <button onClick={handleSave} className="btn-admin-primary flex items-center gap-2">
          <Save size={15} /> {saved ? 'Saved!' : 'Save Changes'}
        </button>
      </div>
    </div>
  );
}

// ─── Services ────────────────────────────────────────────────────────────────
function ServicesTab() {
  const { services, addService, updateService, deleteService } = useStore();
  const [editing, setEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Service>>({});
  const [showAdd, setShowAdd] = useState(false);
  const [newSvc, setNewSvc] = useState<Omit<Service, 'id'>>({ category: 'Cut & Style', name: '', description: '', duration: '', price: '' });

  const categories = ['Cut & Style', 'Color', 'Treatments', 'Extensions', 'Bridal'];

  const startEdit = (svc: Service) => { setEditForm({ ...svc }); setEditing(svc.id); };
  const saveEdit = () => { if (editing) { updateService(editing, editForm); setEditing(null); } };

  const handleAdd = () => {
    if (!newSvc.name) return;
    addService({ ...newSvc, id: Date.now().toString() });
    setNewSvc({ category: 'Cut & Style', name: '', description: '', duration: '', price: '' });
    setShowAdd(false);
  };

  return (
    <div className="bg-white rounded-sm border border-[#C9A96E]/15 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-[#1A1A1A]">Services ({services.length})</h2>
        <button onClick={() => setShowAdd(true)} className="btn-admin-primary flex items-center gap-1.5 text-xs">
          <Plus size={14} /> Add Service
        </button>
      </div>

      {showAdd && (
        <div className="mb-6 p-4 bg-[#F5F0E8] rounded-sm border border-[#C9A96E]/20">
          <h3 className="font-medium text-sm mb-4">New Service</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><label className="label-admin">Name</label>
              <input type="text" value={newSvc.name} onChange={e => setNewSvc(f => ({ ...f, name: e.target.value }))} className="input-admin" placeholder="Service name" /></div>
            <div><label className="label-admin">Category</label>
              <select value={newSvc.category} onChange={e => setNewSvc(f => ({ ...f, category: e.target.value }))} className="input-admin">
                {categories.map(c => <option key={c}>{c}</option>)}
              </select></div>
            <div><label className="label-admin">Price</label>
              <input type="text" value={newSvc.price} onChange={e => setNewSvc(f => ({ ...f, price: e.target.value }))} className="input-admin" placeholder="From KES X,XXX" /></div>
            <div><label className="label-admin">Duration</label>
              <input type="text" value={newSvc.duration} onChange={e => setNewSvc(f => ({ ...f, duration: e.target.value }))} className="input-admin" placeholder="60 min" /></div>
            <div className="sm:col-span-2"><label className="label-admin">Description</label>
              <textarea rows={2} value={newSvc.description} onChange={e => setNewSvc(f => ({ ...f, description: e.target.value }))} className="input-admin resize-none" /></div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleAdd} className="btn-admin-primary text-xs flex items-center gap-1"><Save size={12} /> Add</button>
            <button onClick={() => setShowAdd(false)} className="text-xs text-[#1A1A1A]/50 hover:text-[#1A1A1A]">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {services.map((svc) => (
          <div key={svc.id} className="border border-[#C9A96E]/15 rounded-sm p-4">
            {editing === svc.id ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="label-admin">Name</label>
                    <input type="text" value={editForm.name || ''} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} className="input-admin" /></div>
                  <div><label className="label-admin">Category</label>
                    <select value={editForm.category || ''} onChange={e => setEditForm(f => ({ ...f, category: e.target.value }))} className="input-admin">
                      {categories.map(c => <option key={c}>{c}</option>)}
                    </select></div>
                  <div><label className="label-admin">Price</label>
                    <input type="text" value={editForm.price || ''} onChange={e => setEditForm(f => ({ ...f, price: e.target.value }))} className="input-admin" /></div>
                  <div><label className="label-admin">Duration</label>
                    <input type="text" value={editForm.duration || ''} onChange={e => setEditForm(f => ({ ...f, duration: e.target.value }))} className="input-admin" /></div>
                  <div className="col-span-2"><label className="label-admin">Description</label>
                    <textarea rows={2} value={editForm.description || ''} onChange={e => setEditForm(f => ({ ...f, description: e.target.value }))} className="input-admin resize-none" /></div>
                </div>
                <div className="flex gap-3">
                  <button onClick={saveEdit} className="btn-admin-primary text-xs flex items-center gap-1"><Save size={12} /> Save</button>
                  <button onClick={() => setEditing(null)} className="text-xs text-[#1A1A1A]/50 hover:text-[#1A1A1A]">Cancel</button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] text-[#C9A96E] uppercase tracking-wider block mb-1">{svc.category}</span>
                  <h3 className="font-medium text-sm text-[#1A1A1A]">{svc.name}</h3>
                  <p className="text-xs text-[#1A1A1A]/50 truncate">{svc.description}</p>
                  <div className="flex gap-4 mt-1 text-xs text-[#1A1A1A]/40">
                    <span>{svc.duration}</span><span className="text-[#C9A96E]">{svc.price}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button onClick={() => startEdit(svc)} className="p-1.5 text-[#1A1A1A]/40 hover:text-[#C9A96E]" aria-label="Edit"><Edit3 size={14} /></button>
                  <button onClick={() => deleteService(svc.id)} className="p-1.5 text-[#1A1A1A]/40 hover:text-red-500" aria-label="Delete"><Trash2 size={14} /></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Team ────────────────────────────────────────────────────────────────────
function TeamTab() {
  const { team, addTeamMember, updateTeamMember, deleteTeamMember } = useStore();
  const [editing, setEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<TeamMember>>({});
  const [showAdd, setShowAdd] = useState(false);
  const [newMember, setNewMember] = useState<Omit<TeamMember, 'id'>>({ name: '', title: '', bio: '', specialty: '', instagram: '', image: '' });

  const startEdit = (m: TeamMember) => { setEditForm({ ...m }); setEditing(m.id); };
  const saveEdit = () => { if (editing) { updateTeamMember(editing, editForm); setEditing(null); } };
  const handleAdd = () => {
    if (!newMember.name) return;
    addTeamMember({ ...newMember, id: Date.now().toString() });
    setNewMember({ name: '', title: '', bio: '', specialty: '', instagram: '', image: '' });
    setShowAdd(false);
  };

  return (
    <div className="bg-white rounded-sm border border-[#C9A96E]/15 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-[#1A1A1A]">Team ({team.length})</h2>
        <button onClick={() => setShowAdd(true)} className="btn-admin-primary flex items-center gap-1.5 text-xs">
          <Plus size={14} /> Add Member
        </button>
      </div>

      {showAdd && (
        <div className="mb-6 p-4 bg-[#F5F0E8] rounded-sm border border-[#C9A96E]/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><label className="label-admin">Full Name</label>
              <input type="text" value={newMember.name} onChange={e => setNewMember(m => ({ ...m, name: e.target.value }))} className="input-admin" /></div>
            <div><label className="label-admin">Title</label>
              <input type="text" value={newMember.title} onChange={e => setNewMember(m => ({ ...m, title: e.target.value }))} className="input-admin" /></div>
            <div><label className="label-admin">Specialty</label>
              <input type="text" value={newMember.specialty} onChange={e => setNewMember(m => ({ ...m, specialty: e.target.value }))} className="input-admin" /></div>
            <div><label className="label-admin">Instagram</label>
              <input type="text" value={newMember.instagram} onChange={e => setNewMember(m => ({ ...m, instagram: e.target.value }))} className="input-admin" /></div>
            <div className="sm:col-span-2"><label className="label-admin">Photo URL</label>
              <input type="url" value={newMember.image} onChange={e => setNewMember(m => ({ ...m, image: e.target.value }))} className="input-admin" /></div>
            <div className="sm:col-span-2"><label className="label-admin">Bio</label>
              <textarea rows={2} value={newMember.bio} onChange={e => setNewMember(m => ({ ...m, bio: e.target.value }))} className="input-admin resize-none" /></div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleAdd} className="btn-admin-primary text-xs flex items-center gap-1"><Plus size={12} /> Add</button>
            <button onClick={() => setShowAdd(false)} className="text-xs text-[#1A1A1A]/50">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {team.map((member) => (
          <div key={member.id} className="border border-[#C9A96E]/15 rounded-sm p-4">
            {editing === member.id ? (
              <div className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div><label className="label-admin">Name</label>
                    <input type="text" value={editForm.name || ''} onChange={e => setEditForm(m => ({ ...m, name: e.target.value }))} className="input-admin" /></div>
                  <div><label className="label-admin">Title</label>
                    <input type="text" value={editForm.title || ''} onChange={e => setEditForm(m => ({ ...m, title: e.target.value }))} className="input-admin" /></div>
                  <div><label className="label-admin">Specialty</label>
                    <input type="text" value={editForm.specialty || ''} onChange={e => setEditForm(m => ({ ...m, specialty: e.target.value }))} className="input-admin" /></div>
                  <div><label className="label-admin">Instagram</label>
                    <input type="text" value={editForm.instagram || ''} onChange={e => setEditForm(m => ({ ...m, instagram: e.target.value }))} className="input-admin" /></div>
                  <div className="sm:col-span-2"><label className="label-admin">Photo URL</label>
                    <input type="url" value={editForm.image || ''} onChange={e => setEditForm(m => ({ ...m, image: e.target.value }))} className="input-admin" /></div>
                  <div className="sm:col-span-2"><label className="label-admin">Bio</label>
                    <textarea rows={2} value={editForm.bio || ''} onChange={e => setEditForm(m => ({ ...m, bio: e.target.value }))} className="input-admin resize-none" /></div>
                </div>
                <div className="flex gap-3">
                  <button onClick={saveEdit} className="btn-admin-primary text-xs flex items-center gap-1"><Save size={12} /> Save</button>
                  <button onClick={() => setEditing(null)} className="text-xs text-[#1A1A1A]/50">Cancel</button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img src={member.image} alt={member.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-medium text-sm text-[#1A1A1A]">{member.name}</p>
                    <p className="text-xs text-[#C9A96E]">{member.title}</p>
                    <p className="text-xs text-[#1A1A1A]/40">{member.specialty}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => startEdit(member)} className="p-1.5 text-[#1A1A1A]/40 hover:text-[#C9A96E]"><Edit3 size={14} /></button>
                  <button onClick={() => deleteTeamMember(member.id)} className="p-1.5 text-[#1A1A1A]/40 hover:text-red-500"><Trash2 size={14} /></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Gallery ─────────────────────────────────────────────────────────────────
function GalleryTab() {
  const { gallery, addGalleryItem, deleteGalleryItem } = useStore();
  const [showAdd, setShowAdd] = useState(false);
  const [newItem, setNewItem] = useState<Omit<GalleryItem, 'id'>>({ src: '', alt: '', category: 'Natural Hair' });

  const categories = ['Natural Hair', 'Color', 'Protective Styles', 'Cut & Style', 'Bridal', 'Treatments'];

  const handleAdd = () => {
    if (!newItem.src) return;
    addGalleryItem({ ...newItem, id: Date.now().toString() });
    setNewItem({ src: '', alt: '', category: 'Natural Hair' });
    setShowAdd(false);
  };

  return (
    <div className="bg-white rounded-sm border border-[#C9A96E]/15 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-[#1A1A1A]">Gallery ({gallery.length})</h2>
        <button onClick={() => setShowAdd(true)} className="btn-admin-primary flex items-center gap-1.5 text-xs">
          <Plus size={14} /> Add Image
        </button>
      </div>

      {showAdd && (
        <div className="mb-6 p-4 bg-[#F5F0E8] rounded-sm border border-[#C9A96E]/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2"><label className="label-admin">Image URL</label>
              <input type="url" value={newItem.src} onChange={e => setNewItem(f => ({ ...f, src: e.target.value }))} className="input-admin" placeholder="https://..." /></div>
            <div><label className="label-admin">Caption</label>
              <input type="text" value={newItem.alt} onChange={e => setNewItem(f => ({ ...f, alt: e.target.value }))} className="input-admin" /></div>
            <div><label className="label-admin">Category</label>
              <select value={newItem.category} onChange={e => setNewItem(f => ({ ...f, category: e.target.value }))} className="input-admin">
                {categories.map(c => <option key={c}>{c}</option>)}
              </select></div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleAdd} className="btn-admin-primary text-xs flex items-center gap-1"><Plus size={12} /> Add</button>
            <button onClick={() => setShowAdd(false)} className="text-xs text-[#1A1A1A]/50">Cancel</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {gallery.map((item) => (
          <div key={item.id} className="relative group rounded-sm overflow-hidden border border-[#C9A96E]/15">
            <img src={item.src} alt={item.alt} className="w-full h-28 object-cover" />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <button onClick={() => deleteGalleryItem(item.id)} className="p-2 bg-red-500 text-white rounded-full" aria-label="Delete">
                <Trash2 size={14} />
              </button>
            </div>
            <div className="p-2">
              <p className="text-xs text-[#C9A96E] truncate">{item.category}</p>
              <p className="text-xs text-[#1A1A1A]/60 truncate">{item.alt}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Testimonials ─────────────────────────────────────────────────────────────
function TestimonialsTab() {
  const { testimonials, addTestimonial, updateTestimonial, deleteTestimonial } = useStore();
  const [showAdd, setShowAdd] = useState(false);
  const [newT, setNewT] = useState<Omit<Testimonial, 'id'>>({ name: '', text: '', rating: 5, date: '' });
  const [editing, setEditing] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<Testimonial>>({});

  const startEdit = (t: Testimonial) => { setEditForm({ ...t }); setEditing(t.id); };
  const saveEdit = () => { if (editing) { updateTestimonial(editing, editForm); setEditing(null); } };
  const handleAdd = () => {
    if (!newT.name || !newT.text) return;
    addTestimonial({
      ...newT,
      id: Date.now().toString(),
      date: newT.date || new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
    });
    setNewT({ name: '', text: '', rating: 5, date: '' });
    setShowAdd(false);
  };

  return (
    <div className="bg-white rounded-sm border border-[#C9A96E]/15 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-[#1A1A1A]">Testimonials ({testimonials.length})</h2>
        <button onClick={() => setShowAdd(true)} className="btn-admin-primary flex items-center gap-1.5 text-xs">
          <Plus size={14} /> Add Review
        </button>
      </div>

      {showAdd && (
        <div className="mb-6 p-4 bg-[#F5F0E8] rounded-sm border border-[#C9A96E]/20">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div><label className="label-admin">Client Name</label>
              <input type="text" value={newT.name} onChange={e => setNewT(f => ({ ...f, name: e.target.value }))} className="input-admin" /></div>
            <div><label className="label-admin">Date</label>
              <input type="text" value={newT.date} onChange={e => setNewT(f => ({ ...f, date: e.target.value }))} className="input-admin" placeholder="March 2024" /></div>
            <div><label className="label-admin">Rating</label>
              <select value={newT.rating} onChange={e => setNewT(f => ({ ...f, rating: Number(e.target.value) }))} className="input-admin">
                {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Stars</option>)}
              </select></div>
            <div className="sm:col-span-2"><label className="label-admin">Review</label>
              <textarea rows={3} value={newT.text} onChange={e => setNewT(f => ({ ...f, text: e.target.value }))} className="input-admin resize-none" /></div>
          </div>
          <div className="flex gap-3 mt-4">
            <button onClick={handleAdd} className="btn-admin-primary text-xs flex items-center gap-1"><Plus size={12} /> Add</button>
            <button onClick={() => setShowAdd(false)} className="text-xs text-[#1A1A1A]/50">Cancel</button>
          </div>
        </div>
      )}

      <div className="space-y-3">
        {testimonials.map((t) => (
          <div key={t.id} className="border border-[#C9A96E]/15 rounded-sm p-4">
            {editing === t.id ? (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="label-admin">Name</label>
                    <input type="text" value={editForm.name || ''} onChange={e => setEditForm(f => ({ ...f, name: e.target.value }))} className="input-admin" /></div>
                  <div><label className="label-admin">Rating</label>
                    <select value={editForm.rating ?? 5} onChange={e => setEditForm(f => ({ ...f, rating: Number(e.target.value) }))} className="input-admin">
                      {[5,4,3,2,1].map(r => <option key={r} value={r}>{r} Stars</option>)}
                    </select></div>
                  <div className="col-span-2"><label className="label-admin">Review</label>
                    <textarea rows={3} value={editForm.text || ''} onChange={e => setEditForm(f => ({ ...f, text: e.target.value }))} className="input-admin resize-none" /></div>
                </div>
                <div className="flex gap-3">
                  <button onClick={saveEdit} className="btn-admin-primary text-xs flex items-center gap-1"><Save size={12} /> Save</button>
                  <button onClick={() => setEditing(null)} className="text-xs text-[#1A1A1A]/50">Cancel</button>
                </div>
              </div>
            ) : (
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <p className="font-medium text-sm text-[#1A1A1A]">{t.name}</p>
                    <div className="flex gap-0.5">
                      {Array.from({ length: t.rating }).map((_, i) => <Star key={i} size={10} className="fill-[#C9A96E] text-[#C9A96E]" />)}
                    </div>
                    <span className="text-xs text-[#1A1A1A]/30">{t.date}</span>
                  </div>
                  <p className="text-xs text-[#1A1A1A]/60 line-clamp-2">"{t.text}"</p>
                </div>
                <div className="flex gap-2 shrink-0">
                  <button onClick={() => startEdit(t)} className="p-1.5 text-[#1A1A1A]/40 hover:text-[#C9A96E]"><Edit3 size={14} /></button>
                  <button onClick={() => deleteTestimonial(t.id)} className="p-1.5 text-[#1A1A1A]/40 hover:text-red-500"><Trash2 size={14} /></button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
