import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import LotCard from '../components/LotCard';
import { LotCardSkeleton } from '../components/Skeleton';
import {
  Search,
  Clock,
  Car,
  MapPin,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Zap,
  MousePointerClick,
  Lock,
  QrCode,
  BarChart3,
  Database,
  FolderKanban
} from 'lucide-react';

// Core subsystems aligned directly with Table 1.1 of the SEPM Project Report
const CORE_SUBSYSTEMS = [
  {
    icon: ShieldCheck,
    color: 'text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/60',
    title: '1. Auth & RBAC',
    tech: 'JWT · bcryptjs · Middleware',
    desc: 'Validated signup/login, encrypted credentials, and role-based Driver vs. Admin access control.'
  },
  {
    icon: MapPin,
    color: 'text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60',
    title: '2. Facility Discovery',
    tech: 'React-Leaflet · Express API',
    desc: 'Interactive Bengaluru geo-map across 4 hubs (130 bays) with tariff and vehicle-type filters.'
  },
  {
    icon: Lock,
    color: 'text-amber-600 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/60',
    title: '3. Booking & Mutex Lock',
    tech: 'Mongoose · Atomic Update',
    desc: '10-second live SlotGrid sync, 12-hour bounds, and atomic 409 conflict prevention under concurrency.'
  },
  {
    icon: QrCode,
    color: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/60',
    title: '4. QR & A5 PDF Pass',
    tech: 'qrcode · jsPDF Portrait',
    desc: 'Ceiling-hour billing, labeled demo payment checkout, and printable portrait A5 PDF entry passes.'
  },
  {
    icon: BarChart3,
    color: 'text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/60',
    title: '5. Admin Analytics',
    tech: 'Recharts · CRUD API',
    desc: 'Daily revenue KPIs, occupancy telemetry, 7-day trends, lot CRUD, and bay maintenance locks.'
  },
  {
    icon: Database,
    color: 'text-violet-600 dark:text-violet-400 bg-violet-50 dark:bg-violet-950/60',
    title: '6. Operations & SEPM',
    tech: 'node:test · Dual DB',
    desc: 'Offline memory-DB demo runner, JSON backup/restore, 34 automated tests, and 24CS51 portal.'
  }
];

// Public landing page showcasing search, 3-step workflow, 6 report subsystems, and Bengaluru hubs
export default function Landing() {
  const [lots, setLots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchCity, setSearchCity] = useState('Bengaluru');
  const navigate = useNavigate();

  // Fetch featured parking lots on mount
  useEffect(() => {
    document.title = 'Vehicle Parking Management System';
    const fetchLots = async () => {
      try {
        const res = await api.get('/lots');
        setLots(res.data.lots.slice(0, 4));
      } catch (err) {
        console.error('Failed to load lots:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchLots();
  }, []);

  // Handle hero search submission and route to Find page
  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/find?city=${encodeURIComponent(searchCity)}`);
  };

  return (
    <div className="space-y-16 sm:space-y-24 pb-16">

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 sm:pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 shadow-sm">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-500" />
            <span>Bengaluru Multi-Hub Network · 4 Hubs · 130 Parking Bays</span>
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 dark:text-white tracking-tight max-w-4xl mx-auto leading-tight">
              Vehicle Parking{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-indigo-400">
                Management System
              </span>
            </h1>
            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Discover verified urban hubs, inspect 10-second live slot grids, prevent concurrent double bookings atomically, and download A5 PDF QR passes.
            </p>
          </div>

          {/* Quick Search Card */}
          <div className="max-w-3xl mx-auto bg-white dark:bg-slate-900 rounded-3xl p-4 sm:p-5 shadow-soft-lg border border-slate-200 dark:border-slate-800">
            <form onSubmit={handleSearch} className="grid grid-cols-1 sm:grid-cols-3 gap-3">

              <div className="flex items-center gap-2.5 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <MapPin className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                <div className="text-left flex-1">
                  <label className="text-[10px] font-semibold uppercase text-slate-400 block">City / Hub</label>
                  <input
                    type="text"
                    value={searchCity}
                    onChange={(e) => setSearchCity(e.target.value)}
                    placeholder="e.g. Bengaluru"
                    className="w-full bg-transparent text-sm font-semibold text-slate-800 dark:text-slate-100 focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2.5 px-3.5 py-2.5 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                <Clock className="w-5 h-5 text-indigo-500 flex-shrink-0" />
                <div className="text-left flex-1">
                  <label className="text-[10px] font-semibold uppercase text-slate-400 block">Billing Rule</label>
                  <span className="text-sm font-semibold text-slate-800 dark:text-slate-100 block truncate">
                    Hourly (Max 12h Window)
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-bold text-sm shadow-md transition-all active:scale-95"
              >
                <Search className="w-4 h-4" />
                <span>Find Parking</span>
              </button>

            </form>
          </div>

          {/* Highlights */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>10-Second Live Slot Sync</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-emerald-500" />
              <span>Atomic Conflict Lock (409)</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-indigo-500" />
              <span>Portrait A5 PDF QR Pass</span>
            </span>
          </div>

        </div>
      </section>

      {/* 3-Step Reservation Workflow */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
            How Reservation Works
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
            Reserve a conflict-free bay across Bengaluru hubs in three quick steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-soft text-left relative overflow-hidden group hover:border-indigo-400 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-black text-lg mb-6 group-hover:scale-110 transition-transform">
              1
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Search className="w-5 h-5 text-indigo-500" />
              <span>Search Hubs</span>
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Explore Bengaluru hubs on the List or Leaflet Geo-Map with transparent hourly rates and vehicle filters.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-soft text-left relative overflow-hidden group hover:border-emerald-400 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-black text-lg mb-6 group-hover:scale-110 transition-transform">
              2
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <MousePointerClick className="w-5 h-5 text-emerald-500" />
              <span>Choose Slot</span>
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Select your window and pick any available green stall (Car, Bike, EV Charging, or Accessible) protected by atomic locking.
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-soft text-left relative overflow-hidden group hover:border-indigo-400 transition-colors">
            <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 dark:text-indigo-400 flex items-center justify-center font-black text-lg mb-6 group-hover:scale-110 transition-transform">
              3
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Car className="w-5 h-5 text-indigo-500" />
              <span>Download QR &amp; Park</span>
            </h3>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
              Validate your Indian registration plate, complete demo entry confirmation, and scan your portrait A5 PDF QR pass.
            </p>
          </div>

        </div>
      </section>

      {/* Six System Subsystems (Aligned with SEPM Report Table 1.1) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Three-Tier Modular Architecture
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              Six engineered subsystems built using the Incremental Process Model (Course 24CS51).
            </p>
          </div>

          <Link
            to="/project-management"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 text-xs font-bold hover:bg-indigo-100 dark:hover:bg-indigo-900/50 transition-colors"
          >
            <FolderKanban className="w-4 h-4" />
            <span>Open Project Management Portal</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_SUBSYSTEMS.map(({ icon: Icon, color, title, tech, desc }) => (
            <div
              key={title}
              className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-soft space-y-2.5"
            >
              <div className="flex items-center gap-3">
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white">{title}</h3>
                  <p className="text-[11px] font-mono text-slate-400">{tech}</p>
                </div>
              </div>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Parking Lots Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              Featured Parking Hubs in Bengaluru
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              MG Road, Indiranagar, Koramangala &amp; Whitefield
            </p>
          </div>

          <Link
            to="/find"
            className="flex items-center gap-1.5 text-sm font-bold text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 transition-colors"
          >
            <span>View All Hubs</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <LotCardSkeleton />
            <LotCardSkeleton />
            <LotCardSkeleton />
            <LotCardSkeleton />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {lots.map((lot) => (
              <LotCard key={lot._id} lot={lot} availableCount={lot.availableSlotsCount} />
            ))}
          </div>
        )}
      </section>

    </div>
  );
}
