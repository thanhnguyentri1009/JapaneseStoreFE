import { API_URL } from '@/common/constants/apiUrl';
import { Profile, UpdateProfilePayload } from '@/types/profile';
import defaultAxios from './axiosService';

const profileService = {
  getProfile: () => defaultAxios.get<Profile>(API_URL.profile.profileMe),

  updateProfile: (payload: UpdateProfilePayload) =>
    defaultAxios.patch<Profile>(API_URL.profile.profileMe, payload),
};

export default profileService;
