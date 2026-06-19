'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LogOut, Package, User } from 'lucide-react';
import { toast } from 'sonner';
import profileService from '@/services/profileService';
import orderService from '@/services/orderService';
import authService from '@/services/authService';
import { UpdateProfilePayload } from '@/types/profile';
import ProfileSection from './sections/ProfileSection';
import OrdersSection from './sections/OrdersSection';

type Tab = 'profile' | 'orders';

const profileSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  phone: z.string().min(1, 'Phone number is required'),
  address: z.string().min(1, 'Address is required'),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;

export default function Profile() {
  const [activeTab, setActiveTab] = useState<Tab>('profile');
  const [isEditing, setIsEditing] = useState(false);
  const queryClient = useQueryClient();

  const { data: profile, isLoading: profileLoading } = useQuery({
    queryKey: ['profile'],
    queryFn: () => profileService.getProfile().then((res) => res.data),
    retry: false,
  });

  const { data: orders, isLoading: ordersLoading } = useQuery({
    queryKey: ['orders', profile?.id],
    queryFn: () => orderService.getOrdersByCustomer(profile!.id).then((res) => res.data),
    enabled: activeTab === 'orders' && !!profile?.id,
  });

  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    values: {
      fullName: profile?.fullName ?? '',
      phone: profile?.phone ?? '',
      address: profile?.address ?? '',
    },
  });

  const { mutate: updateProfile, isPending } = useMutation({
    mutationFn: (data: UpdateProfilePayload) => profileService.updateProfile(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['profile'] });
      toast.success('Profile updated successfully');
      setIsEditing(false);
    },
    onError: () => {
      toast.error('Failed to update profile');
    },
  });

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    if (tab === 'profile') setIsEditing(false);
  };

  const initials = profile?.fullName
    ? profile.fullName
        .split(' ')
        .map((n) => n[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '?';

  return (
    <div className="min-h-[calc(100vh-65px)] bg-[#fdf8f2] py-10 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-semibold text-[#3d2b1a] mb-8">My Account</h1>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="md:w-60 shrink-0">
            <div className="bg-white border border-[#e8d8c8] rounded-2xl p-6 mb-4 flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-[#f5ede0] border-2 border-[#c8956c] flex items-center justify-center text-2xl font-semibold text-[#6b4226] mb-3">
                {profileLoading ? '?' : initials}
              </div>
              <p className="text-[15px] font-medium text-[#3d2b1a] truncate w-full">
                {profileLoading ? '...' : (profile?.fullName ?? 'User')}
              </p>
            </div>

            <nav className="bg-white border border-[#e8d8c8] rounded-2xl overflow-hidden">
              <button
                onClick={() => handleTabChange('profile')}
                className={`w-full flex items-center gap-3 px-5 py-3.5 text-[14px] font-medium border-l-2 transition-colors ${
                  activeTab === 'profile'
                    ? 'text-[#6b4226] bg-[#f5ede0] border-[#c8956c]'
                    : 'text-[#7a5c42] hover:bg-[#fdf8f2] border-transparent hover:border-[#e8d8c8]'
                }`}
              >
                <User size={16} />
                Profile
              </button>
              <button
                onClick={() => handleTabChange('orders')}
                className={`w-full flex items-center gap-3 px-5 py-3.5 text-[14px] font-medium border-l-2 transition-colors ${
                  activeTab === 'orders'
                    ? 'text-[#6b4226] bg-[#f5ede0] border-[#c8956c]'
                    : 'text-[#7a5c42] hover:bg-[#fdf8f2] border-transparent hover:border-[#e8d8c8]'
                }`}
              >
                <Package size={16} />
                My Orders
              </button>
              <button
                onClick={() => authService.logout()}
                className="w-full flex items-center gap-3 px-5 py-3.5 text-[14px] text-[#c0392b] hover:bg-red-50 border-l-2 border-transparent hover:border-red-200 transition-colors"
              >
                <LogOut size={16} />
                Logout
              </button>
            </nav>
          </aside>

          {/* Content */}
          <div className="flex-1 bg-white border border-[#e8d8c8] rounded-2xl p-6 md:p-8">
            {activeTab === 'profile' ? (
              <ProfileSection
                profile={profile}
                isLoading={profileLoading}
                isEditing={isEditing}
                isPending={isPending}
                form={form}
                onEdit={() => setIsEditing(true)}
                onCancel={() => {
                  form.reset();
                  setIsEditing(false);
                }}
                onSubmit={(v) => updateProfile(v)}
              />
            ) : (
              <OrdersSection orders={orders} isLoading={ordersLoading} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
