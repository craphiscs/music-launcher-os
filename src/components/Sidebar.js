import { Home, Users, Share2, Video, ShoppingBag, ShieldCheck, Search, HelpCircle } from 'lucide-react';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-background border-r border-white/5 h-screen flex flex-col sticky top-0 hidden lg:flex">
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-neon rounded-lg flex items-center justify-center font-black text-black text-xl">P</div>
          <span className="font-black tracking-tighter text-xl">PRO</span>
        </div>

        <nav className="space-y-1">
          <NavItem icon={<Home className="w-4 h-4" />} label="Home" active />
          <NavItem icon={<Users className="w-4 h-4" />} label="Roster" />
          <NavItem icon={<Share2 className="w-4 h-4" />} label="Outsource" />
          <NavItem icon={<Video className="w-4 h-4" />} label="Videos" />
          <NavItem icon={<ShoppingBag className="w-4 h-4" />} label="Merch" />
          <NavItem icon={<ShieldCheck className="w-4 h-4" />} label="Copyright" />
          <NavItem icon={<Search className="w-4 h-4" />} label="Music Lens" />
        </nav>
      </div>

      <div className="mt-auto p-6 space-y-4">
        <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
          <HelpCircle className="w-4 h-4" />
          <span className="text-xs font-bold">Help center</span>
        </div>
        <div className="pt-4 border-t border-white/5">
          <div className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-violet animate-pulse"></div>
             <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-violet">Artists Basic</p>
                <p className="text-[9px] text-muted-foreground">Free Plan</p>
             </div>
          </div>
        </div>
      </div>
    </aside>
  );
}

function NavItem({ icon, label, active = false }) {
  return (
    <div className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all ${active ? 'bg-white/5 text-foreground' : 'text-muted-foreground hover:text-foreground hover:bg-white/5'}`}>
      {icon}
      <span className="text-xs font-bold">{label}</span>
    </div>
  );
}
