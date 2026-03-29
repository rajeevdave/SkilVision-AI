import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useStore = create(
  persist(
    (set) => ({
      userId:       null,
      capturedBlob: null,
      capturedDataUrl: null,
      result:       null,
      history:      [],

      setUserId:     (id)           => set({ userId: id }),
      setCaptured:   (blob, dataUrl) => set({ capturedBlob: blob, capturedDataUrl: dataUrl }),
      clearCaptured: ()             => set({ capturedBlob: null, capturedDataUrl: null }),
      setResult:     (r)            => set({ result: r }),
      clearResult:   ()             => set({ result: null }),

      addToHistory: (entry) => set(s => {
        // Store image from result if available
        const imageData = entry.image_data_url || entry.imageData || null
        const newEntry  = {
          analysis_id:  entry.analysis_id,
          skin_score:   entry.skin_score,
          skin_type:    entry.skin_type,
          issues:       entry.issues || [],
          signals:      entry.signals || {},
          imageData:    imageData,
          captured_at:  entry.captured_at || new Date().toISOString(),
        }
        // Avoid duplicates
        const exists = s.history.some(h => h.analysis_id === newEntry.analysis_id)
        if (exists) return s
        return { history: [newEntry, ...s.history].slice(0, 20) }
      }),
    }),
    {
      name: 'skinvision-store',
      partialize: (state) => ({
        userId:  state.userId,
        history: state.history,
      }),
    }
  )
)
