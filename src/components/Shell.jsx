import { useEffect, useMemo, useState } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import {
  Bell,
  BookOpen,
  Calculator,
  ChevronRight,
  ExternalLink,
  FileBarChart,
  FolderKanban,
  HandHeart,
  Landmark,
  LayoutDashboard,
  Leaf,
  LogOut,
  Map,
  Menu,
  Search,
  Settings,
  SunMedium,
  Users,
  X,
  Zap,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { Logo } from "@/components/Visuals";
import { formatDate, greeting, initials, todayLabel } from "@/lib/format";

const userNav = [
  { to: "/app", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/app/monitoring", label: "Energy Monitoring", icon: Zap },
  { to: "/app/calculator", label: "Solar Calculator", icon: Calculator },
  { to: "/app/projects", label: "Community Projects", icon: FolderKanban },
  { to: "/app/participation", label: "Participation", icon: HandHeart },
  { to: "/app/map", label: "Renewable Energy Map", icon: Map },
  { to: "/app/learn", label: "Learning Centre", icon: BookOpen },
  { to: "/app/schemes", label: "Government Schemes", icon: Landmark },
  { to: "/app/carbon", label: "Carbon Footprint", icon: Leaf },
  { to: "/app/reports", label: "Reports", icon: FileBarChart },
  { to: "/app/settings", label: "Settings", icon: Settings },
];

const adminNav = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "User Management", icon: Users },
  { to: "/admin/projects", label: "Community Projects", icon: FolderKanban },
  { to: "/admin/energy", label: "Energy Data", icon: Zap },
  { to: "/admin/content", label: "Learning Content", icon: BookOpen },
  { to: "/admin/schemes", label: "Government Schemes", icon: Landmark },
  { to: "/admin/resources", label: "Official Resources", icon: ExternalLink },
  { to: "/admin/suggestions", label: "Suggestions", icon: HandHeart },
  { to: "/admin/reports", label: "Reports", icon: FileBarChart },
  { to: "/admin/settings", label: "Settings", icon: Settings },
];

const publicLinks = [
  ["/", "Home"],
  ["/about", "About"],
  ["/awareness", "Awareness"],
  ["/schemes", "Schemes"],
  ["/projects", "Projects"],
  ["/contact", "Contact"],
];

export function PublicLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <div className="min-h-screen bg-canvas text-ink">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-3 focus:py-2">
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-[#E6EEE8] bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" aria-label="UrjaSetu home"><Logo /></Link>
          <nav className="hidden items-center gap-1 lg:flex">
            {publicLinks.map(([to, label]) => (
              <NavLink
                key={to}
                to={to}
                end={to === "/"}
                className={({ isActive }) =>
                  `rounded-full px-3 py-2 text-sm font-semibold ${isActive ? "bg-mint text-pine" : "text-mute hover:text-ink"}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="hidden items-center gap-2 lg:flex">
            <Link to="/login" className="rounded-full px-3 py-2 text-sm font-semibold text-ink">Sign in</Link>
            <Link to="/register" className="rounded-full bg-pine px-4 py-2 text-sm font-semibold text-white">Create account</Link>
          </div>
          <button className="rounded-full p-2 lg:hidden" onClick={() => setOpen((value) => !value)} aria-label="Menu">
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open ? (
          <div className="space-y-1 border-t border-[#E6EEE8] px-4 py-3 lg:hidden">
            {publicLinks.map(([to, label]) => (
              <Link key={to} to={to} className="block rounded-xl px-3 py-2 text-sm font-semibold">{label}</Link>
            ))}
            <Link to="/login" className="block rounded-xl px-3 py-2 text-sm font-semibold">Sign in</Link>
            <Link to="/register" className="block rounded-xl bg-pine px-3 py-2 text-center text-sm font-semibold text-white">Create account</Link>
          </div>
        ) : null}
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="mt-16 bg-pine text-mint">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo light />
            <p className="mt-4 text-sm leading-6 text-white/80">
              A community portal for understanding renewable energy, estimating rooftop solar, and coordinating local projects in Karnataka.
            </p>
          </div>
          <FooterCol title="Explore" links={[["/awareness", "Awareness"], ["/schemes", "Government schemes"], ["/projects", "Community projects"], ["/app/calculator", "Solar calculator"]]} />
          <FooterCol title="Portal" links={[["/about", "About"], ["/contact", "Contact"], ["/login", "Sign in"], ["/register", "Register"]]} />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">Official desks</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><a className="hover:text-white" href="https://pmsuryaghar.gov.in" target="_blank" rel="noreferrer">PM Surya Ghar</a></li>
              <li><a className="hover:text-white" href="https://pmkusum.mnre.gov.in" target="_blank" rel="noreferrer">PM-KUSUM</a></li>
              <li><a className="hover:text-white" href="https://kredl.karnataka.gov.in" target="_blank" rel="noreferrer">KREDL</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 px-4 py-4 text-center text-xs text-white/70">
          Information on this website may be wrong or out of date. Verify details with official sources before making decisions. Estimates are not sanctions, quotations, or guaranteed savings. Records in this demonstration stay in your browser.
        </div>
      </footer>
    </div>
  );
}

function FooterCol({ title, links }) {
  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/70">{title}</p>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map(([to, label]) => (
          <li key={to}><Link className="hover:text-white" to={to}>{label}</Link></li>
        ))}
      </ul>
    </div>
  );
}

export function UserLayout() {
  return (
    <AppFrame
      nav={userNav}
      home="/app"
      scope="app"
      title="Energy dashboard"
    />
  );
}

export function AdminLayout() {
  return (
    <AppFrame
      nav={adminNav}
      home="/admin"
      scope="admin"
      title="Administration"
      admin
    />
  );
}

function AppFrame({ nav, home, scope, title, admin = false }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <div className="min-h-screen bg-canvas p-2 text-ink md:p-4">
      <div className="mx-auto flex min-h-[calc(100vh-1rem)] max-w-[1440px] overflow-hidden rounded-[28px] bg-[#F7F8F6] shadow-shell md:min-h-[calc(100vh-2rem)]">
        <aside className="hidden w-[248px] shrink-0 flex-col border-r border-[#E7EEE9] bg-white px-4 py-5 lg:flex">
          <Link to={home}><Logo /></Link>
          {admin ? <p className="mt-3 rounded-full bg-mint px-3 py-1 text-center text-[11px] font-bold uppercase tracking-wider text-forest">Admin desk</p> : null}
          <p className="mt-6 px-2 text-[11px] font-bold uppercase tracking-[0.16em] text-mute">Menu</p>
          <nav className="mt-2 flex-1 space-y-1">
            {nav.map((item) => (
              <SideLink key={item.to} item={item} />
            ))}
          </nav>
          {!admin ? <Promo /> : <Link to="/app" className="mt-4 rounded-2xl bg-canvas px-3 py-3 text-sm font-semibold text-forest">Open household view</Link>}
        </aside>
        {open ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <button className="absolute inset-0 bg-ink/40" aria-label="Close menu" onClick={() => setOpen(false)} />
            <aside className="absolute left-0 top-0 flex h-full w-[280px] flex-col bg-white p-4">
              <div className="mb-4 flex items-center justify-between">
                <Logo />
                <button onClick={() => setOpen(false)} aria-label="Close"><X /></button>
              </div>
              <nav className="space-y-1 overflow-auto">
                {nav.map((item) => (
                  <SideLink key={item.to} item={item} />
                ))}
              </nav>
            </aside>
          </div>
        ) : null}
        <div className="flex min-w-0 flex-1 flex-col">
          <TopBar title={title} scope={scope} onMenu={() => setOpen(true)} />
          <div id="main" className="flex-1 px-3 py-4 md:px-6 md:py-6">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}

function SideLink({ item }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold ${
          isActive ? "bg-mint text-pine" : "text-[#3D5348] hover:bg-canvas"
        }`
      }
    >
      <Icon size={18} />
      {item.label}
    </NavLink>
  );
}

function Promo() {
  return (
    <div className="mt-4 rounded-3xl bg-pine p-4 text-white">
      <SunMedium size={18} />
      <p className="mt-3 text-sm font-bold">Household solar, sized from your bill</p>
      <p className="mt-1 text-xs leading-5 text-mint">An estimate with the assumptions written beside it.</p>
      <Link to="/app/calculator" className="mt-3 inline-flex items-center gap-1 text-sm font-bold text-white">
        Open calculator <ChevronRight size={16} />
      </Link>
    </div>
  );
}

function TopBar({ title, scope, onMenu }) {
  const { session, logout, notifications, markNotification } = useApp();
  const navigate = useNavigate();
  const [notesOpen, setNotesOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const mine = notifications.filter((item) => item.userId === session?.id);
  const unread = mine.filter((item) => !item.read).length;
  return (
    <header className="sticky top-0 z-30 flex flex-wrap items-center gap-3 border-b border-[#E7EEE9] bg-white/90 px-3 py-3 backdrop-blur md:px-6">
      <button className="rounded-full p-2 lg:hidden" onClick={onMenu} aria-label="Open navigation"><Menu /></button>
      <div className="min-w-0 flex-1">
        <QuickSearch scope={scope} />
      </div>
      <p className="hidden text-sm font-semibold text-mute xl:block">{todayLabel()}</p>
      <div className="relative">
        <button className="relative rounded-full border border-[#E7EEE9] p-2" aria-label="Notifications" onClick={() => { setNotesOpen((v) => !v); setProfileOpen(false); }}>
          <Bell size={18} />
          {unread ? <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-gold" /> : null}
        </button>
        {notesOpen ? (
          <div className="absolute right-0 z-40 mt-2 w-80 rounded-2xl border border-[#E7EEE9] bg-white p-3 shadow-shell">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-sm font-extrabold">Notifications</p>
              <Link to={scope === "admin" ? "/admin" : "/app/notifications"} className="text-xs font-bold text-forest" onClick={() => setNotesOpen(false)}>View all</Link>
            </div>
            <div className="max-h-80 space-y-2 overflow-auto">
              {mine.length === 0 ? <p className="text-sm text-mute">No notifications yet.</p> : mine.slice(0, 5).map((item) => (
                <button
                  key={item.id}
                  className={`block w-full rounded-xl px-3 py-2 text-left ${item.read ? "bg-canvas" : "bg-mint/60"}`}
                  onClick={() => {
                    markNotification(item.id);
                    setNotesOpen(false);
                    if (item.href) navigate(item.href);
                  }}
                >
                  <span className="block text-sm font-bold">{item.title}</span>
                  <span className="block text-xs leading-5 text-mute">{item.body}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}
      </div>
      <div className="relative">
        <button className="flex items-center gap-2 rounded-full border border-[#E7EEE9] py-1 pl-1 pr-3" onClick={() => { setProfileOpen((v) => !v); setNotesOpen(false); }}>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-pine text-xs font-bold text-white">{initials(session?.name)}</span>
          <span className="hidden text-left sm:block">
            <span className="block text-sm font-bold leading-4">{session?.name}</span>
            <span className="block text-[11px] text-mute">{greeting().replace("Good ", "")} · {session?.role}</span>
          </span>
        </button>
        {profileOpen ? (
          <div className="absolute right-0 z-40 mt-2 w-52 rounded-2xl border border-[#E7EEE9] bg-white p-2 shadow-shell">
            <Link className="block rounded-xl px-3 py-2 text-sm font-semibold hover:bg-canvas" to={scope === "admin" ? "/admin/settings" : "/app/settings"} onClick={() => setProfileOpen(false)}>Profile and settings</Link>
            {session?.role === "admin" ? <Link className="block rounded-xl px-3 py-2 text-sm font-semibold hover:bg-canvas" to="/app" onClick={() => setProfileOpen(false)}>Household dashboard</Link> : null}
            <button
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold text-red-800 hover:bg-red-50"
              onClick={async () => { await logout(); navigate("/"); }}
            >
              <LogOut size={16} /> Sign out
            </button>
          </div>
        ) : null}
      </div>
      <span className="sr-only">{title}</span>
    </header>
  );
}

function QuickSearch({ scope }) {
  const { projects, schemes, lessons } = useApp();
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const base = scope === "admin" ? "/admin" : scope === "app" ? "/app" : "";
    const items = [
      ...projects.map((project) => ({
        label: project.name,
        hint: project.location,
        to: scope === "admin" ? "/admin/projects" : `${base || ""}/projects/${project.id}`.replace("//", "/"),
      })),
      ...schemes.map((scheme) => ({
        label: scheme.name,
        hint: "Scheme",
        to: scope === "admin" ? "/admin/schemes" : `${scope === "app" ? "/app" : ""}/schemes/${scheme.id}`,
      })),
      ...lessons.map((lesson) => ({
        label: lesson.title,
        hint: lesson.category,
        to: scope === "app" || scope === "admin" ? `/app/learn/${lesson.slug}` : `/awareness/${lesson.slug}`,
      })),
    ];
    return items.filter((item) => `${item.label} ${item.hint}`.toLowerCase().includes(q)).slice(0, 7);
  }, [lessons, projects, query, schemes, scope]);

  return (
    <div className="relative max-w-xl">
      <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-mute" />
      <input
        value={query}
        onChange={(event) => { setQuery(event.target.value); setOpen(true); }}
        onFocus={() => setOpen(true)}
        placeholder="Search projects, schemes, lessons"
        className="w-full rounded-full border border-[#E7EEE9] bg-canvas py-2.5 pl-9 pr-3 text-sm outline-none focus:border-forest focus:bg-white"
        aria-label="Search the portal"
      />
      {open && query.trim().length >= 2 ? (
        <div className="absolute z-40 mt-2 w-full rounded-2xl border border-[#E7EEE9] bg-white p-2 shadow-shell">
          {results.length === 0 ? <p className="px-3 py-2 text-sm text-mute">No matches.</p> : results.map((item) => (
            <button
              key={`${item.to}-${item.label}`}
              className="block w-full rounded-xl px-3 py-2 text-left hover:bg-canvas"
              onClick={() => { setOpen(false); setQuery(""); navigate(item.to); }}
            >
              <span className="block text-sm font-bold">{item.label}</span>
              <span className="block text-xs text-mute">{item.hint}</span>
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export function projectPath(scope, id) {
  return scope === "app" ? `/app/projects/${id}` : `/projects/${id}`;
}

export function formatStamp(value) {
  return formatDate(value);
}
