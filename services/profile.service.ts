import type { Address, Profile } from "@/types";
import { mockFetch } from "./mock/client";
import { addresses as seedAddresses, profile as seedProfile } from "./mock/data/profile";

export const profileService = {
  async getProfile(): Promise<Profile> {
    return mockFetch(() => seedProfile);
  },

  async updateProfile(input: Partial<Profile>): Promise<Profile> {
    return mockFetch(() => ({ ...seedProfile, ...input }), 300);
  },

  async getAddresses(): Promise<Address[]> {
    return mockFetch(() => seedAddresses);
  },

  async addAddress(input: Omit<Address, "id">): Promise<Address[]> {
    return mockFetch(() => {
      const id = `addr-${Date.now()}`;
      const address = { ...input, id };
      return input.isDefault ? seedAddresses.map((a) => ({ ...a, isDefault: false })).concat(address) : [...seedAddresses, address];
    }, 300);
  },

  async updateAddress(id: string, input: Partial<Address>): Promise<Address[]> {
    return mockFetch(
      () => seedAddresses.map((a) => (a.id === id ? { ...a, ...input, id } : a)),
      300
    );
  },

  async removeAddress(id: string): Promise<Address[]> {
    return mockFetch(() => seedAddresses.filter((a) => a.id !== id), 300);
  },
};