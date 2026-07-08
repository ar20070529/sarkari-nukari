import { useState, useEffect } from 'react'

export function useNotifications() {
  const [permission, setPermission] = useState(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission
    }
    return 'default'
  })
  const [showPopup, setShowPopup] = useState(false)

  useEffect(() => {
    if (permission === 'default' && 'Notification' in window) {
      const timer = setTimeout(() => setShowPopup(true), 3000)
      return () => clearTimeout(timer)
    }
  }, [permission])

  const requestPermission = async () => {
    if (!('Notification' in window)) return false
    const result = await Notification.requestPermission()
    setPermission(result)
    setShowPopup(false)
    return result === 'granted'
  }

  const dismissPopup = () => setShowPopup(false)

  const sendNotification = (title, body) => {
    if (permission === 'granted') {
      new Notification(title, { body, icon: '/favicon.svg' })
    }
  }

  return { permission, showPopup, requestPermission, dismissPopup, sendNotification }
}
