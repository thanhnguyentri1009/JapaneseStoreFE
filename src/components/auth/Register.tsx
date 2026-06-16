'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

import CustomInput from '@/common/components/CustomInput';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { routes } from '@/routes/Routers';
import authService from '@/services/authService';

const registerSchema = z
  .object({
    username: z.string().min(1, 'Username is required'),
    email: z.email('Invalid email address'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterForm = z.infer<typeof registerSchema>;

const BRANDS = ['Ohuhu', 'Copic', 'Sakura', 'Kuretake', 'Muse', 'Pentel'];

export default function Register() {
  const form = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { username: '', email: '', password: '', confirmPassword: '' },
    mode: 'onBlur',
  });

  const onSubmit = async ({ confirmPassword: _, ...values }: RegisterForm) => {
    try {
      await authService.register(values);
      window.location.href = routes.LOGIN;
    } catch {
      form.setError('root', { message: 'Registration failed. Please try again.' });
    }
  };

  return (
    <div className="relative flex min-h-screen overflow-hidden bg-[#f5ede0]">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[#e8c9a8] opacity-40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[#d4a07a] opacity-30 blur-3xl" />
      <div className="pointer-events-none absolute top-1/3 right-1/4 h-64 w-64 rounded-full bg-[#f0dcc8] opacity-50 blur-2xl" />

      {/* Left panel — form */}
      <div className="flex w-full items-center justify-center px-6 lg:w-3/5">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            <h1 className="text-2xl font-semibold text-[#6b4226]">Create account</h1>
            <p className="mt-1 text-sm text-[#7a5c42]">Join us and explore Japanese art supplies</p>
          </div>

          <div className="rounded-2xl border border-[#f0dcc8] bg-white p-8 shadow-sm">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
                <CustomInput control={form.control} name="username" label="Username" placeholder="Enter your username" />

                <CustomInput
                  control={form.control}
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="Enter your email"
                />

                <CustomInput
                  control={form.control}
                  name="password"
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                />

                <CustomInput
                  control={form.control}
                  name="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  placeholder="Re-enter your password"
                />

                {form.formState.errors.root && (
                  <p className="text-sm text-destructive">{form.formState.errors.root.message}</p>
                )}

                <Button
                  type="submit"
                  disabled={form.formState.isSubmitting}
                  className="mt-2 w-full bg-[#6b4226] hover:bg-[#9b6b45] text-white"
                >
                  {form.formState.isSubmitting ? 'Creating account...' : 'Create account'}
                </Button>
              </form>
            </Form>

            <p className="mt-6 text-center text-sm text-[#7a5c42]">
              Already have an account?{' '}
              <a href={routes.LOGIN} className="font-medium text-[#6b4226] hover:underline">
                Sign in
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Right panel — hidden on mobile */}
      <div className="hidden lg:flex lg:w-2/5 flex-col justify-between bg-[#6b4226] px-14 py-12">
        <div className="text-[11px] tracking-[3px] uppercase text-[#c8956c]">✦ Japanese Store</div>

        <div>
          <p className="mb-3 text-[11px] tracking-[2px] uppercase text-[#c8956c]">✦ start your journey</p>
          <h2 className="text-4xl font-medium leading-snug text-white">
            Discover the art<br />of Japanese<br />stationery
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#d4b49a]">
            Create an account to track orders,<br />save favourites and get exclusive deals.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {BRANDS.map((b) => (
              <span key={b} className="rounded-full bg-[#9b6b45] px-3 py-1 text-xs text-[#f5ede0]">
                {b}
              </span>
            ))}
          </div>
        </div>

        <div className="text-xs text-[#9b6b45]">© 2026 Japanese Store</div>
      </div>
    </div>
  );
}
