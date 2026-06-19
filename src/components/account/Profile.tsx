'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LogOut, Package, User, Pencil, Check, X, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import profileService from '@/services/profileService';
import orderService from '@/services/orderService';
import authService from '@/services/authService';
import { UpdateProfilePayload } from '@/types/profile';
import CustomInput from '@/common/components/CustomInput';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';

type Tab = 'profile' | 'orders';

const profileSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  phone: z.string().min(1, 'Phone number is required'),
  address: z.string().min(1, 'Address is required'),
});

type ProfileFormValues = z.infer<typeof profileSchema>;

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

  const handleCancel = () => {
    form.reset();
    setIsEditing(false);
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
                onCancel={handleCancel}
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

/* ── Profile section ───────────────────────────────────────────── */

interface ProfileSectionProps {
  profile: { fullName?: string; phone?: string; address?: string } | undefined;
  isLoading: boolean;
  isEditing: boolean;
  isPending: boolean;
  form: ReturnType<typeof useForm<ProfileFormValues>>;
  onEdit: () => void;
  onCancel: () => void;
  onSubmit: (v: ProfileFormValues) => void;
}

function ProfileSection({ profile, isLoading, isEditing, isPending, form, onEdit, onCancel, onSubmit }: ProfileSectionProps) {
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-[#3d2b1a]">Personal Information</h2>
        {!isEditing && (
          <button
            onClick={onEdit}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full text-[13px] text-[#6b4226] border border-[#c8956c] hover:bg-[#f5ede0] transition-colors"
          >
            <Pencil size={13} />
            Edit
          </button>
        )}
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-14 bg-[#f5ede0] rounded-xl animate-pulse" />
          ))}
        </div>
      ) : isEditing ? (
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
            <CustomInput control={form.control} name="fullName" label="Full Name" placeholder="Your full name" />
            <CustomInput control={form.control} name="phone" label="Phone Number" placeholder="Your phone number" type="tel" />
            <CustomInput control={form.control} name="address" label="Address" placeholder="Your address" />
            <div className="flex gap-3 pt-2">
              <Button
                type="submit"
                disabled={isPending}
                className="flex items-center gap-1.5 bg-[#6b4226] hover:bg-[#9b6b45] text-white rounded-full px-6"
              >
                <Check size={14} />
                {isPending ? 'Saving...' : 'Save Changes'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={onCancel}
                disabled={isPending}
                className="flex items-center gap-1.5 rounded-full px-6 border-[#c8956c] text-[#6b4226] hover:bg-[#f5ede0]"
              >
                <X size={14} />
                Cancel
              </Button>
            </div>
          </form>
        </Form>
      ) : (
        <div className="space-y-5">
          <ProfileField label="Full Name" value={profile?.fullName} />
          <ProfileField label="Phone Number" value={profile?.phone} />
          <ProfileField label="Address" value={profile?.address} />
        </div>
      )}
    </>
  );
}

function ProfileField({ label, value }: { label: string; value?: string }) {
  return (
    <div className="border-b border-[#f0e4d6] pb-4 last:border-0 last:pb-0">
      <p className="text-[12px] text-[#9b6b45] uppercase tracking-wide mb-1">{label}</p>
      <p className="text-[15px] text-[#3d2b1a]">
        {value || <span className="text-[#c8a882] italic">Not set</span>}
      </p>
    </div>
  );
}

/* ── Orders section ────────────────────────────────────────────── */

const STATUS_STYLES: Record<string, { label: string; className: string }> = {
  PENDING:    { label: 'Pending',    className: 'bg-amber-100 text-amber-700' },
  CONFIRMED:  { label: 'Confirmed',  className: 'bg-blue-100 text-blue-700' },
  PROCESSING: { label: 'Processing', className: 'bg-purple-100 text-purple-700' },
  DELIVERED:  { label: 'Delivered',  className: 'bg-green-100 text-green-700' },
  CANCELLED:  { label: 'Cancelled',  className: 'bg-red-100 text-red-700' },
};

interface Order {
  id: string;
  status: string;
  createdAt: string;
  note?: string;
}

function OrdersSection({ orders, isLoading }: { orders: Order[] | undefined; isLoading: boolean }) {
  return (
    <>
      <h2 className="text-lg font-semibold text-[#3d2b1a] mb-6">My Orders</h2>

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-[#f5ede0] rounded-xl animate-pulse" />
          ))}
        </div>
      ) : !orders || orders.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <Package size={40} className="text-[#c8956c] mb-3 opacity-50" />
          <p className="text-[15px] text-[#7a5c42] font-medium">No orders yet</p>
          <p className="text-[13px] text-[#c8a882] mt-1">Your orders will appear here once you place one.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const status = STATUS_STYLES[order.status] ?? { label: order.status, className: 'bg-gray-100 text-gray-600' };
            const date = new Date(order.createdAt).toLocaleDateString('en-US', {
              year: 'numeric',
              month: 'short',
              day: 'numeric',
            });
            return (
              <div
                key={order.id}
                className="flex items-center justify-between px-5 py-4 border border-[#e8d8c8] rounded-xl hover:bg-[#fdf8f2] transition-colors"
              >
                <div className="flex flex-col gap-0.5">
                  <span className="text-[13px] font-medium text-[#3d2b1a]">
                    #{order.id.slice(0, 8).toUpperCase()}
                  </span>
                  <span className="text-[12px] text-[#9b6b45]">{date}</span>
                  {order.note && (
                    <span className="text-[12px] text-[#c8a882] italic">{order.note}</span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <span className={`text-[12px] font-medium px-3 py-1 rounded-full ${status.className}`}>
                    {status.label}
                  </span>
                  <ChevronRight size={16} className="text-[#c8956c]" />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </>
  );
}
