import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { login } from '@/routes';
import { store } from '@/routes/register';

export default function Register() {
    return (
        <>
            <Head title="Daftar" />
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&display=swap');
                .payroll-auth { font-family: 'DM Sans', sans-serif; }
                .payroll-auth input { background: rgba(255,255,255,0.05) !important; border-color: rgba(255,255,255,0.1) !important; color: white !important; border-radius: 12px !important; height: 44px !important; padding: 0 16px !important; font-size: 13px !important; }
                .payroll-auth input:focus { border-color: rgba(16,185,129,0.5) !important; outline: none !important; box-shadow: 0 0 0 3px rgba(16,185,129,0.1) !important; }
                .payroll-auth input::placeholder { color: rgba(255,255,255,0.2) !important; }
            `}</style>

            <Form
                {...store.form()}
                resetOnSuccess={['password', 'password_confirmation']}
                disableWhileProcessing
                className="payroll-auth flex flex-col gap-4"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-3.5">
                            {/* Name + Company side by side */}
                            <div className="grid gap-3.5 sm:grid-cols-2">
                                <div className="grid gap-1.5">
                                    <Label htmlFor="name" className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
                                        Nama Lengkap
                                    </Label>
                                    <Input
                                        id="name"
                                        type="text"
                                        required
                                        autoFocus
                                        tabIndex={1}
                                        autoComplete="name"
                                        name="name"
                                        placeholder="Budi Santoso"
                                    />
                                    <InputError message={errors.name} />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label htmlFor="company" className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
                                        Nama Perusahaan
                                    </Label>
                                    <Input
                                        id="company"
                                        type="text"
                                        tabIndex={2}
                                        name="company"
                                        placeholder="PT. Contoh Jaya"
                                    />
                                </div>
                            </div>

                            <div className="grid gap-1.5">
                                <Label htmlFor="email" className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
                                    Email Kerja
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    required
                                    tabIndex={3}
                                    autoComplete="email"
                                    name="email"
                                    placeholder="hr@perusahaan.com"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-3.5 sm:grid-cols-2">
                                <div className="grid gap-1.5">
                                    <Label htmlFor="password" className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
                                        Password
                                    </Label>
                                    <PasswordInput
                                        id="password"
                                        required
                                        tabIndex={4}
                                        autoComplete="new-password"
                                        name="password"
                                        placeholder="Min. 8 karakter"
                                    />
                                    <InputError message={errors.password} />
                                </div>

                                <div className="grid gap-1.5">
                                    <Label htmlFor="password_confirmation" className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
                                        Konfirmasi Password
                                    </Label>
                                    <PasswordInput
                                        id="password_confirmation"
                                        required
                                        tabIndex={5}
                                        autoComplete="new-password"
                                        name="password_confirmation"
                                        placeholder="Ulangi password"
                                    />
                                    <InputError message={errors.password_confirmation} />
                                </div>
                            </div>

                            <Button
                                type="submit"
                                className="mt-1 h-12 w-full rounded-2xl bg-[#10B981] text-[13px] font-bold text-white shadow-[0_6px_24px_-6px_#10B981] hover:bg-[#0EA571] disabled:opacity-50 transition-all"
                                tabIndex={6}
                                data-test="register-user-button"
                            >
                                {processing && <Spinner className="mr-2 h-4 w-4" />}
                                {processing ? 'Membuat akun...' : 'Buat Akun — Gratis 30 Hari'}
                            </Button>
                        </div>

                        {/* Trust note */}
                        <p className="text-center text-[11px] text-white/22 leading-relaxed">
                            Dengan mendaftar, kamu menyetujui{' '}
                            <span className="text-[#10B981]/60 cursor-pointer hover:text-[#10B981]">Syarat & Ketentuan</span>
                            {' '}dan{' '}
                            <span className="text-[#10B981]/60 cursor-pointer hover:text-[#10B981]">Kebijakan Privasi</span> kami.
                        </p>

                        <p className="text-center text-[12px] text-white/30">
                            Sudah punya akun?{' '}
                            <TextLink href={login()} tabIndex={7} className="font-semibold text-[#10B981] hover:text-[#34D399]">
                                Masuk di sini
                            </TextLink>
                        </p>
                    </>
                )}
            </Form>
        </>
    );
}

Register.layout = {
    title: 'Mulai perjalanan payroll-mu 🚀',
    description: 'Coba gratis 30 hari, tidak perlu kartu kredit',
};