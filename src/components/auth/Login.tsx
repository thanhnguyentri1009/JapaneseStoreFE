'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useMutation } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import CustomInput from '@/common/components/CustomInput';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { routes } from '@/routes/Routers';
import authService from '@/services/authService';
import { AuthResponse } from '@/types/auth';

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

type LoginForm = z.infer<typeof loginSchema>;

export default function Login() {
  const form = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
    mode: 'onBlur',
  });

  const { mutate: login, isPending } = useMutation({
    mutationFn: authService.login,
    onSuccess: ({ data }: { data: AuthResponse }) => {
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);
      window.location.href = routes.HOME;
    },
    onError: () => {
      form.setError('root', { message: 'Invalid username or password.' });
    },
  });

  const onSubmit = (values: LoginForm) => login(values);

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#f5ede0]">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#e8c9a8] opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#d4a07a] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/4 h-64 w-64 rounded-full bg-[#f0dcc8] opacity-50 blur-2xl" />

      {/* Right panel — hidden on mobile */}
      <div className="hidden lg:flex lg:w-2/5 order-last flex-col justify-between bg-[#6b4226] px-14 py-12">
        <div className="text-[11px] tracking-[3px] uppercase text-[#c8956c]">✦ Japanese Store</div>

        <div>
          <p className="mb-3 text-[11px] tracking-[2px] uppercase text-[#c8956c]">✦ authentic japanese art supplies</p>
          <h2 className="text-4xl font-medium leading-snug text-white">
            Your destination
            <br />
            for Japanese
            <br />
            art supplies
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#d4b49a]">
            Over 500 products from Ohuhu, Copic,
            <br />
            Sakura, Kuretake — imported directly.
          </p>

          <div className="mt-8 flex gap-6">
            {[
              { num: '500+', lbl: 'products' },
              { num: '12k+', lbl: 'orders' },
              { num: '4.9★', lbl: 'rating' },
            ].map((s) => (
              <div key={s.lbl}>
                <div className="text-2xl font-semibold text-white">{s.num}</div>
                <div className="text-xs text-[#c8956c]">{s.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-xs text-[#9b6b45]">© 2026 Japanese Store</div>
      </div>

      {/* Left panel — form */}
      <div className="flex w-full items-center justify-center px-6 lg:w-3/5">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-[#6b4226]">Welcome back</h1>
            <p className="mt-1 text-sm text-[#7a5c42]">Sign in to your account</p>
          </div>

          <div className="rounded-2xl border border-[#f0dcc8] bg-white p-8 shadow-sm">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <CustomInput
                  control={form.control}
                  name="username"
                  label="Username"
                  placeholder="Enter your username"
                />

                <CustomInput
                  control={form.control}
                  name="password"
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                />

                {form.formState.errors.root && (
                  <p className="text-sm text-destructive">{form.formState.errors.root.message}</p>
                )}

                <Button
                  type="submit"
                  disabled={isPending}
                  className="mt-2 w-full bg-[#6b4226] hover:bg-[#9b6b45] text-white"
                >
                  {isPending ? 'Signing in...' : 'Sign in'}
                </Button>
              </form>
            </Form>

            <p className="mt-6 text-center text-sm text-[#7a5c42]">
              Don&apos;t have an account?{' '}
              <a href={routes.REGISTER} className="font-medium text-[#6b4226] hover:underline">
                Register
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
