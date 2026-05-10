import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { supabase, Database, ProjectRow } from "../lib/supabase";
import MagneticButton from "../components/MagneticButton";
import Toast, { ToastType } from "../components/Toast";

type ProjectInsert = Database['public']['Tables']['projects']['Insert'];

interface ProjectForm extends Omit<ProjectInsert, 'image' | 'tags'> {
  tags: string; 
}

const initialForm: ProjectForm = {
  title: "",
  subtitle: "",
  description: "",
  tags: "",
  year: new Date().getFullYear().toString(),
  live_url: "",
  source_url: "",
  color: "bg-violet/20",
  accent_color: "#6B5B95",
};

export default function Admin() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [formData, setFormData] = useState<ProjectForm>(initialForm);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: ToastType; isVisible: boolean }>({
    message: "",
    type: "info",
    isVisible: false,
  });

  const showToast = (message: string, type: ToastType) => {
    setToast({ message, type, isVisible: true });
  };

  useEffect(() => {
    checkUser();
    fetchProjects();
  }, [navigate]);

  const checkUser = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      navigate("/login");
    } else {
      setLoading(false);
    }
  };

  const fetchProjects = async () => {
    const { data, error } = await supabase
      .from('projects')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (data) setProjects(data as ProjectRow[]);
    if (error) console.error(error);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/login");
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleAddProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imageFile) {
      showToast("Mohon pilih gambar terlebih dahulu.", "error");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Upload Gambar ke Supabase Storage (bucket: 'projects')
      const fileExt = imageFile.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      
      const { error: uploadError } = await supabase.storage
        .from('projects')
        .upload(fileName, imageFile);

      if (uploadError) throw new Error("Gagal mengupload gambar: " + uploadError.message);

      // 2. Dapatkan URL Publik
      const { data: { publicUrl } } = supabase.storage
        .from('projects')
        .getPublicUrl(fileName);

      // 3. Simpan Data ke Database
      const newProject: ProjectInsert = {
        ...formData,
        image: publicUrl,
        tags: formData.tags.split(',').map(tag => tag.trim()), 
      };

      const { error: dbError } = await supabase
        .from('projects')
        .insert(newProject as any);

      if (dbError) throw new Error("Gagal menyimpan ke database: " + dbError.message);

      // Reset Form jika sukses
      setFormData(initialForm);
      setImageFile(null);
      setImagePreview(null);
      if (fileInputRef.current) fileInputRef.current.value = "";
      
      showToast("Project berhasil ditambahkan!", "success");
      fetchProjects(); 
      
    } catch (err: any) {
      showToast(err.message, "error");
    }
    
    setIsSubmitting(false);
  };

  const handleDelete = async (id: string, imageUrl: string) => {
    if (!window.confirm("Hapus project ini secara permanen?")) return;
    
    // Hapus dari Database
    const { error: dbError } = await supabase.from('projects').delete().eq('id', id);
    if (dbError) {
      showToast("Error menghapus dari database: " + dbError.message, "error");
      return;
    }

    // Ekstrak nama file dari URL untuk dihapus dari Storage
    try {
      const urlParts = imageUrl.split('/');
      const fileName = urlParts[urlParts.length - 1];
      await supabase.storage.from('projects').remove([fileName]);
    } catch (e) {
      console.error("Gagal menghapus gambar dari storage", e);
    }

    fetchProjects();
  };

  if (loading) {
    return <div className="min-h-screen bg-ink flex items-center justify-center text-parchment font-jakarta font-black text-2xl animate-pulse">LOADING SYSTEM...</div>;
  }

  return (
    <div className="min-h-screen bg-parchment text-ink p-8">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header Admin */}
        <div className="flex items-center justify-between border-b-[4px] border-ink pb-6">
          <div>
            <h1 className="font-jakarta font-black text-5xl uppercase tracking-tighter leading-none mb-2">
              Command <span className="text-violet">Center</span>
            </h1>
            <p className="font-fraunces italic text-ink/60">Manage your portfolio projects in real-time.</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={() => navigate("/")}
              className="px-6 py-3 bg-parchment text-ink border-[3px] border-ink font-jakarta font-black text-xs uppercase tracking-widest hover:bg-ink/5 transition-colors"
            >
              View Site
            </button>
            <button 
              onClick={handleLogout}
              className="px-6 py-3 bg-red-500 text-ink border-[3px] border-ink font-jakarta font-black text-xs uppercase tracking-widest shadow-neubrutal-sm hover:-translate-y-1 transition-transform"
            >
              Logout ⏏
            </button>
          </div>
        </div>

        {/* Form Tambah Proyek - Centered */}
        <div className="border-[4px] border-ink shadow-neubrutal bg-white p-8">
          <h2 className="font-jakarta font-black text-2xl text-center uppercase tracking-wider mb-8 pb-4 border-b-2 border-ink/20">Add New Project</h2>
          
          <form onSubmit={handleAddProject} className="space-y-6 max-w-2xl mx-auto">
            {/* Image Upload Area */}
            <div className="border-[3px] border-dashed border-ink/30 p-6 text-center hover:bg-ink/5 transition-colors cursor-pointer relative">
              <input 
                ref={fileInputRef}
                type="file" 
                accept="image/*" 
                onChange={handleImageChange}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
              />
              
              {imagePreview ? (
                <div className="flex flex-col items-center">
                  <img src={imagePreview} alt="Preview" className="h-48 object-cover border-2 border-ink mb-4 shadow-neubrutal-sm" />
                  <span className="font-jakarta font-bold text-xs uppercase text-ink/60">Click to change image</span>
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center pointer-events-none">
                  <div className="text-4xl mb-2">📸</div>
                  <span className="font-jakarta font-black text-sm uppercase tracking-widest text-ink/70">Upload Thumbnail Project</span>
                  <span className="font-fraunces text-xs italic text-ink/50 mt-1">PNG, JPG, or WebP</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-black uppercase tracking-widest mb-1 block">Title</label>
                <input required type="text" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="w-full border-[3px] border-ink p-3 focus:outline-none focus:border-violet" placeholder="e.g. DigitalGift" />
              </div>
              <div>
                <label className="text-xs font-black uppercase tracking-widest mb-1 block">Subtitle</label>
                <input required type="text" value={formData.subtitle} onChange={e => setFormData({...formData, subtitle: e.target.value})} className="w-full border-[3px] border-ink p-3 focus:outline-none focus:border-violet" placeholder="e.g. E-Commerce Platform" />
              </div>
            </div>

            <div>
              <label className="text-xs font-black uppercase tracking-widest mb-1 block">Description</label>
              <textarea required rows={4} value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="w-full border-[3px] border-ink p-3 resize-none focus:outline-none focus:border-violet" placeholder="Write the details about your project..." />
            </div>

            <div>
              <label className="text-xs font-black uppercase tracking-widest mb-1 block">Tags (comma separated)</label>
              <input required type="text" value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} className="w-full border-[3px] border-ink p-3 focus:outline-none focus:border-violet" placeholder="React, Tailwind, Supabase" />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-black uppercase tracking-widest mb-1 block">Year</label>
                <input required type="text" value={formData.year} onChange={e => setFormData({...formData, year: e.target.value})} className="w-full border-[3px] border-ink p-3 focus:outline-none focus:border-violet" />
              </div>
              <div>
                <label className="text-xs font-black uppercase tracking-widest mb-1 block">Theme Color (CSS Class)</label>
                <input required type="text" value={formData.color} onChange={e => setFormData({...formData, color: e.target.value})} className="w-full border-[3px] border-ink p-3 focus:outline-none focus:border-violet" placeholder="bg-violet/20" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="text-xs font-black uppercase tracking-widest mb-1 block">Live URL</label>
                <input required type="text" value={formData.live_url} onChange={e => setFormData({...formData, live_url: e.target.value})} className="w-full border-[3px] border-ink p-3 focus:outline-none focus:border-violet" placeholder="https://" />
              </div>
              <div>
                <label className="text-xs font-black uppercase tracking-widest mb-1 block">Source Code URL</label>
                <input required type="text" value={formData.source_url} onChange={e => setFormData({...formData, source_url: e.target.value})} className="w-full border-[3px] border-ink p-3 focus:outline-none focus:border-violet" placeholder="https://github.com/..." />
              </div>
            </div>
            
            <div>
              <label className="text-xs font-black uppercase tracking-widest mb-1 block">Accent Hex Color</label>
              <input required type="color" value={formData.accent_color} onChange={e => setFormData({...formData, accent_color: e.target.value})} className="w-full h-14 border-[3px] border-ink cursor-pointer p-1" />
            </div>

            <MagneticButton 
              type="submit"
              disabled={isSubmitting} 
              variant="default"
              cursorLabel="PUBLISH"
              className="w-full py-5 mt-4"
            >
              {isSubmitting ? "UPLOADING..." : "PUBLISH PROJECT ✦"}
            </MagneticButton>
          </form>
        </div>

        {/* Daftar Proyek (Database) - Bawahnya */}
        <div className="border-[4px] border-ink bg-parchment">
          <div className="bg-ink text-parchment p-4 font-jakarta font-black uppercase tracking-widest text-sm flex justify-between">
            <span>Database: Projects</span>
            <span>{projects.length} Items</span>
          </div>
          
          <div className="p-6 space-y-4">
            {projects.length === 0 ? (
              <div className="text-center py-20 text-ink/50 font-jakarta font-bold uppercase tracking-widest border-[3px] border-dashed border-ink/20">
                No projects found. Add one above.
              </div>
            ) : (
              projects.map(project => (
                <div key={project.id} className="border-[3px] border-ink p-4 flex flex-col md:flex-row gap-6 bg-white items-center hover:bg-ink/5 transition-colors">
                  <div className="w-full md:w-40 h-28 bg-ink/10 overflow-hidden border-[3px] border-ink flex-shrink-0 shadow-neubrutal-sm">
                    <img src={project.image} alt="thumb" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0 text-center md:text-left">
                    <h3 className="font-black text-2xl mb-1">{project.title}</h3>
                    <p className="font-fraunces italic text-ink/60 mb-2">{project.subtitle}</p>
                    <p className="text-[10px] font-bold text-ink/60 uppercase tracking-widest truncate max-w-lg">
                      Tags: {project.tags.join(', ')}
                    </p>
                  </div>
                  <div className="flex-shrink-0 w-full md:w-auto">
                    <button 
                      onClick={() => handleDelete(project.id, project.image)}
                      className="w-full md:w-auto bg-[#EF4444] text-ink border-[3px] border-ink px-6 py-3 font-black text-xs uppercase tracking-widest shadow-neubrutal-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
                    >
                      Delete Project
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
      
      <Toast 
        message={toast.message} 
        type={toast.type} 
        isVisible={toast.isVisible} 
        onClose={() => setToast({ ...toast, isVisible: false })} 
      />
    </div>
  );
}
