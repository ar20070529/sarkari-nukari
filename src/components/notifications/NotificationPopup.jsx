import { useState } from 'react'
import { X, Bell } from 'lucide-react'
import { useNotifications } from '../../hooks/useNotifications'

export default function NotificationPopup() {
  const { showPopup, requestPermission, dismissPopup } = useNotifications()

  if (!showPopup) return null

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center">
      <div className="fixed inset-0 bg-black/40" onClick={dismissPopup} />
      <div className="relative bg-white rounded-2xl shadow-2xl p-6 max-w-sm w-full animate-slide-up">
        <button
          onClick={dismissPopup}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
          aria-label="Dismiss"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-primary-50 rounded-xl flex items-center justify-center">
            <Bell className="w-6 h-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-heading font-semibold text-gray-900">Stay Updated!</h3>
            <p className="text-sm text-gray-500">Get instant job alerts</p>
          </div>
        </div>

        <p className="text-sm text-gray-600 mb-5">
          Enable browser notifications to receive instant alerts when new government jobs are posted. Never miss an opportunity!
        </p>

        <div className="flex gap-3">
          <button onClick={dismissPopup} className="flex-1 px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
            Maybe Later
          </button>
          <button onClick={requestPermission} className="flex-1 btn-primary text-sm">
            Enable Notifications
          </button>
        </div>
      </div>
    </div>
  )
}
