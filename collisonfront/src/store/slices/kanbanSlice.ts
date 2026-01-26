import { create } from 'zustand'
import { Vehicle } from '@/types'

interface KanbanState {
  draggedVehicle: Vehicle | null
  setDraggedVehicle: (vehicle: Vehicle | null) => void
}

export const useKanbanStore = create<KanbanState>((set) => ({
  draggedVehicle: null,
  setDraggedVehicle: (vehicle: Vehicle | null) => set({ draggedVehicle: vehicle }),
}))

