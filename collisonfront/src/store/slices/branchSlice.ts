import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface BranchState {
  selectedBranch: string | null
  setSelectedBranch: (branch: string | null) => void
}

export const useBranchStore = create<BranchState>()(
  persist(
    (set) => ({
      selectedBranch: null,
      setSelectedBranch: (branch: string | null) => set({ selectedBranch: branch }),
    }),
    {
      name: 'branch-storage',
    }
  )
)

