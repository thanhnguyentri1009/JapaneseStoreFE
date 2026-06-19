'use client';

import { useForm } from 'react-hook-form';
import { Pencil, Check, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import CustomInput from '@/common/components/CustomInput';
import { type ProfileFormValues } from '../Profile';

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

export default function ProfileSection({
  profile,
  isLoading,
  isEditing,
  isPending,
  form,
  onEdit,
  onCancel,
  onSubmit,
}: ProfileSectionProps) {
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
            <CustomInput
              control={form.control}
              name="phone"
              label="Phone Number"
              placeholder="Your phone number"
              type="tel"
            />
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
      <p className="text-[15px] text-[#3d2b1a]">{value || <span className="text-[#c8a882] italic">Not set</span>}</p>
    </div>
  );
}
