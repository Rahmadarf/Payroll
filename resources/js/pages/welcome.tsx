import { Head, Link, usePage } from '@inertiajs/react';
import { dashboard, login, register } from '@/routes';

export default function Welcome({
    canRegister = true,
}: {
    canRegister?: boolean;
}) {
    const { auth } = usePage().props;

    return (
        <>
            <Head title="Welcome" />
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=DM+Mono:wght@400;500&display=swap');
                .payroll-root { font-family: 'DM Sans', sans-serif; }
                .mono { font-family: 'DM Mono', monospace; }
            `}</style>

            <div className="payroll-root relative min-h-screen overflow-hidden bg-[#0D1117] text-white">

                {/* Atmosphere */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -top-32 left-1/3 h-[480px] w-[480px] rounded-full bg-[#10B981]/8 blur-[120px]" />
                    <div className="absolute bottom-0 right-0 h-[400px] w-[500px] rounded-full bg-[#0EA5E9]/5 blur-[120px]" />
                    <div
                        className="absolute inset-0 opacity-[0.035]"
                        style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', backgroundSize: '28px 28px' }}
                    />
                </div>

                {/* Nav */}
                <header className="relative z-10 flex items-center justify-between px-8 py-5 lg:px-16">
                    <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#10B981]">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                                <rect x="2" y="3" width="14" height="2" rx="1" fill="white" />
                                <rect x="2" y="7" width="9" height="2" rx="1" fill="white" fillOpacity="0.7" />
                                <rect x="2" y="11" width="11" height="2" rx="1" fill="white" fillOpacity="0.7" />
                                <circle cx="14" cy="13.5" r="2.8" fill="white" fillOpacity="0.9" />
                                <path d="M12.8 13.5l.9.9 1.8-1.8" stroke="#10B981" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </div>
                        <div>
                            <span className="block text-[13px] font-bold leading-none tracking-tight text-white">GajiKu</span>
                            <span className="block text-[9px] font-semibold uppercase tracking-[0.12em] text-[#10B981]/60 mt-0.5">Payroll System</span>
                        </div>
                    </div>

                    <nav className="flex items-center gap-2">
                        {auth.user ? (
                            <Link href={dashboard()} className="rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0EA571] transition-colors">
                                Buka Dashboard →
                            </Link>
                        ) : (
                            <>
                                <Link href={login()} className="rounded-xl border border-white/10 px-5 py-2.5 text-sm font-medium text-white/55 hover:border-white/20 hover:text-white transition-all">
                                    Masuk
                                </Link>
                                {canRegister && (
                                    <Link href={register()} className="rounded-xl bg-[#10B981] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_-6px_#10B981] hover:bg-[#0EA571] transition-all">
                                        Daftar Gratis
                                    </Link>
                                )}
                            </>
                        )}
                    </nav>
                </header>

                <main className="relative z-10 mx-auto max-w-7xl px-6 pt-14 pb-24 lg:px-16">
                    <div className="flex flex-col items-center gap-16 lg:flex-row lg:items-center">

                        {/* Copy */}
                        <div className="flex-1 text-center lg:text-left">
                            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#10B981]/25 bg-[#10B981]/10 px-4 py-1.5 text-xs font-semibold text-[#10B981]">
                                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#10B981]" />
                                Dipercaya 500+ perusahaan di Indonesia
                            </div>

                            <h1 className="mb-5 text-4xl font-bold leading-[1.15] tracking-tight lg:text-[52px]">
                                Gaji tepat waktu,{' '}
                                <br className="hidden lg:block" />
                                <span className="text-[#10B981]">setiap bulan.</span>
                                <br className="hidden lg:block" />
                                <span className="text-white/80">Tanpa drama.</span>
                            </h1>

                            <p className="mb-8 max-w-md text-base leading-relaxed text-white/40 lg:text-[17px]">
                                Kelola penggajian, slip gaji, PPh 21, dan BPJS — semua dalam satu platform yang mudah dipahami HR maupun karyawan.
                            </p>

                            <div className="flex flex-col items-center gap-3 sm:flex-row lg:items-start">
                                {canRegister && (
                                    <Link href={register()} className="w-full rounded-2xl bg-[#10B981] px-8 py-4 text-sm font-bold text-white shadow-[0_8px_32px_-8px_#10B981] hover:bg-[#0EA571] hover:shadow-[0_12px_40px_-6px_#10B981] transition-all sm:w-auto">
                                        Mulai Gratis — Tanpa Kartu Kredit
                                    </Link>
                                )}
                                <Link href={login()} className="w-full rounded-2xl border border-white/10 px-8 py-4 text-sm font-semibold text-white/55 hover:border-white/20 hover:text-white transition-all sm:w-auto">
                                    Sudah punya akun? Masuk
                                </Link>
                            </div>

                            <div className="mt-8 flex items-center justify-center gap-8 lg:justify-start">
                                {[
                                    { value: '500+', label: 'Perusahaan' },
                                    { value: '50rb+', label: 'Karyawan aktif' },
                                    { value: '99.9%', label: 'Uptime SLA' },
                                ].map((s) => (
                                    <div key={s.label}>
                                        <div className="text-lg font-bold text-white">{s.value}</div>
                                        <div className="text-xs text-white/30">{s.label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Dashboard mockup */}
                        <div className="relative w-full flex-shrink-0 lg:w-[460px]">
                            <div className="absolute inset-4 rounded-3xl bg-[#10B981]/12 blur-3xl" />
                            <div className="relative rounded-3xl border border-white/8 bg-[#111827]/80 p-5 backdrop-blur-sm">

                                <div className="mb-4 flex items-center justify-between">
                                    <span className="text-xs font-semibold text-white/50">Ringkasan Penggajian</span>
                                    <span className="rounded-lg bg-[#10B981]/15 px-2.5 py-1 text-[10px] font-bold text-[#10B981]">Mei 2025</span>
                                </div>

                                <div className="mb-4 grid grid-cols-3 gap-2.5">
                                    {[
                                        { label: 'Total Gaji', value: 'Rp 248 Jt', note: '↑ Tepat waktu' },
                                        { label: 'Karyawan', value: '42 orang', note: '+3 bulan ini' },
                                        { label: 'Sudah Dibayar', value: '100%', note: '✓ Selesai' },
                                    ].map((c) => (
                                        <div key={c.label} className="rounded-2xl border border-white/6 bg-white/4 p-3">
                                            <div className="mb-1.5 text-[9px] font-semibold uppercase tracking-wider text-white/30">{c.label}</div>
                                            <div className="mono text-[13px] font-bold text-white leading-none mb-1">{c.value}</div>
                                            <div className="text-[9px] font-medium text-[#10B981]">{c.note}</div>
                                        </div>
                                    ))}
                                </div>

                                {/* Bar chart */}
                                <div className="mb-4 rounded-2xl border border-white/6 bg-white/3 px-4 pt-4 pb-3">
                                    <div className="mb-3 text-[10px] font-medium text-white/35">Penggajian 6 Bulan Terakhir</div>
                                    <div className="flex items-end gap-1.5" style={{ height: '60px' }}>
                                        {[48, 65, 58, 78, 70, 100].map((h, i) => (
                                            <div key={i} className="flex flex-1 flex-col items-center">
                                                <div
                                                    className="w-full rounded-t-md"
                                                    style={{
                                                        height: `${h * 0.58}px`,
                                                        background: i === 5 ? '#10B981' : `rgba(16,185,129,${0.12 + i * 0.06})`,
                                                    }}
                                                />
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-2 flex justify-between">
                                        {['Des', 'Jan', 'Feb', 'Mar', 'Apr', 'Mei'].map((m, i) => (
                                            <span key={m} className={`text-[8px] ${i === 5 ? 'text-[#10B981] font-semibold' : 'text-white/22'}`}>{m}</span>
                                        ))}
                                    </div>
                                </div>

                                {/* Employee list */}
                                <div className="space-y-2">
                                    {[
                                        { name: 'Budi Santoso', role: 'Senior Developer', amount: 'Rp 12.500.000', status: 'Lunas', statusColor: 'text-[#10B981]' },
                                        { name: 'Siti Rahayu', role: 'HR Manager', amount: 'Rp 9.800.000', status: 'Lunas', statusColor: 'text-[#10B981]' },
                                        { name: 'Ahmad Fauzi', role: 'UI Designer', amount: 'Rp 8.200.000', status: 'Proses', statusColor: 'text-amber-400' },
                                    ].map((e) => (
                                        <div key={e.name} className="flex items-center justify-between rounded-xl border border-white/5 bg-white/3 px-3 py-2.5">
                                            <div className="flex items-center gap-2.5">
                                                <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-[#10B981]/18 text-[11px] font-bold text-[#10B981]">
                                                    {e.name[0]}
                                                </div>
                                                <div>
                                                    <div className="text-[11px] font-semibold text-white/75">{e.name}</div>
                                                    <div className="text-[9px] text-white/28">{e.role}</div>
                                                </div>
                                            </div>
                                            <div className="text-right">
                                                <div className={`mono text-[11px] font-bold text-white/65`}>{e.amount}</div>
                                                <div className={`text-[9px] font-semibold ${e.statusColor}`}>{e.status}</div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Feature strip */}
                    <div className="mt-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                        {[
                            { icon: '📋', title: 'Slip Gaji Otomatis', desc: 'Generate & kirim slip gaji ke seluruh karyawan dalam satu klik.' },
                            { icon: '🧾', title: 'PPh 21 & BPJS', desc: 'Perhitungan pajak dan iuran otomatis sesuai regulasi terbaru.' },
                            { icon: '📱', title: 'Self-Service Karyawan', desc: 'Karyawan cek slip gaji, cuti, dan riwayat langsung dari HP.' },
                            { icon: '🔐', title: 'Data Aman', desc: 'Keamanan tingkat enterprise dengan enkripsi end-to-end.' },
                        ].map((f) => (
                            <div key={f.title} className="group rounded-2xl border border-white/7 bg-white/3 p-5 transition-all hover:border-[#10B981]/20 hover:bg-white/5">
                                <div className="mb-3 text-2xl">{f.icon}</div>
                                <h3 className="mb-1.5 text-sm font-semibold text-white/80 group-hover:text-[#10B981] transition-colors">{f.title}</h3>
                                <p className="text-xs leading-relaxed text-white/32">{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </>
    );
}