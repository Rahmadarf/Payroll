import { Form, Head } from '@inertiajs/react';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import TextLink from '@/components/text-link';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';
import { register } from '@/routes';
import { store } from '@/routes/login';
import { request } from '@/routes/password';

type Props = {
    status?: string;
    canResetPassword: boolean;
    canRegister: boolean;
};

export default function Login({ status, canResetPassword, canRegister }: Props) {
    return (
        <>
            <Head title="Masuk" />
            <style>{`
                @import url('https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=DM+Mono:wght@400;500&display=swap');
                .payroll-auth { font-family: 'DM Sans', sans-serif; }
                .payroll-auth input { background: rgba(255,255,255,0.05) !important; border-color: rgba(255,255,255,0.1) !important; color: white !important; border-radius: 12px !important; height: 48px !important; padding: 0 16px !important; font-size: 14px !important; }
                .payroll-auth input:focus { border-color: rgba(16,185,129,0.5) !important; outline: none !important; box-shadow: 0 0 0 3px rgba(16,185,129,0.1) !important; }
                .payroll-auth input::placeholder { color: rgba(255,255,255,0.2) !important; }
            `}</style>

            <Form
                {...store.form()}
                resetOnSuccess={['password']}
                className="payroll-auth flex flex-col gap-5"
            >
                {({ processing, errors }) => (
                    <>
                        <div className="grid gap-4">
                            <div className="grid gap-1.5">
                                <Label htmlFor="email" className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
                                    Email / Username
                                </Label>
                                <Input
                                    id="email"
                                    type="email"
                                    name="email"
                                    required
                                    autoFocus
                                    tabIndex={1}
                                    autoComplete="email"
                                    placeholder="nama@perusahaan.com"
                                />
                                <InputError message={errors.email} />
                            </div>

                            <div className="grid gap-1.5">
                                <div className="flex items-center justify-between">
                                    <Label htmlFor="password" className="text-[10px] font-semibold uppercase tracking-[0.1em] text-white/35">
                                        Password
                                    </Label>
                                    {canResetPassword && (
                                        <TextLink href={request()} tabIndex={5} className="text-[11px] font-medium text-[#10B981] hover:text-[#34D399]">
                                            Lupa password?
                                        </TextLink>
                                    )}
                                </div>
                                <PasswordInput
                                    id="password"
                                    name="password"
                                    required
                                    tabIndex={2}
                                    autoComplete="current-password"
                                    placeholder="••••••••••"
                                />
                                <InputError message={errors.password} />
                            </div>

                            <div className="flex items-center gap-2.5">
                                <Checkbox
                                    id="remember"
                                    name="remember"
                                    tabIndex={3}
                                    className="border-white/20 data-[state=checked]:bg-[#10B981] data-[state=checked]:border-[#10B981]"
                                />
                                <Label htmlFor="remember" className="text-[13px] font-normal text-white/40 cursor-pointer">
                                    Tetap masuk di perangkat ini
                                </Label>
                            </div>

                            <Button
                                type="submit"
                                className="mt-1 h-12 w-full rounded-2xl bg-[#10B981] text-[13px] font-bold text-white shadow-[0_6px_24px_-6px_#10B981] hover:bg-[#0EA571] disabled:opacity-50 transition-all"
                                tabIndex={4}
                                disabled={processing}
                                data-test="login-button"
                            >
                                {processing && <Spinner className="mr-2 h-4 w-4" />}
                                {processing ? 'Sedang masuk...' : 'Masuk ke Dashboard'}
                            </Button>
                        </div>

                        {canRegister && (
                            <p className="text-center text-[12px] text-white/30">
                                Belum punya akun?{' '}
                                <TextLink href={register()} tabIndex={5} className="font-semibold text-[#10B981] hover:text-[#34D399]">
                                    Daftar gratis sekarang
                                </TextLink>
                            </p>
                        )}
                    </>
                )}
            </Form>

            {status && (
                <div className="mt-4 rounded-2xl border border-[#10B981]/20 bg-[#10B981]/8 px-4 py-3 text-center text-sm font-medium text-[#10B981]">
                    {status}
                </div>
            )}
        </>
    );
}

Login.layout = {
    title: 'Selamat datang kembali 👋',
    description: 'Masuk ke akun payroll Anda',
};