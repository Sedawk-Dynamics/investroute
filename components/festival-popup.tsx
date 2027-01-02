"use client"

import { useEffect, useState } from "react"
import * as Dialog from "@radix-ui/react-dialog"
import { X } from "lucide-react"
import styles from "./festival-popup.module.css"

export function FestivalPopup() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const image = new Image()
    image.onload = () => setOpen(true)
    image.src = "/new-year-2027.webp"
    return () => { image.onload = null }
  }, [])

  useEffect(() => {
    if (!open) return

    const dismiss = () => setOpen(false)
    const timer = window.setTimeout(dismiss, 4000)
    const events = ["wheel", "touchmove", "scroll"]
    for (const event of events) {
      window.addEventListener(event, dismiss, { passive: true, capture: true })
    }
    return () => {
      window.clearTimeout(timer)
      for (const event of events) {
        window.removeEventListener(event, dismiss, true)
      }
    }
  }, [open])

  return (
    <>
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className={styles.backdrop} />
          <Dialog.Content className={styles.card}>
            <Dialog.Title className="sr-only">Happy New Year 2027</Dialog.Title>
            <Dialog.Description className="sr-only">
              Invest Route Capital wishes you a year of growth, joy and new possibilities.
            </Dialog.Description>
            <img src="/new-year-2027.webp" width={1254} height={1254} alt="" />
            <Dialog.Close
              aria-label="Close greeting"
              className="absolute right-0 top-0 grid size-11 place-items-center rounded-full text-white hover:text-amber-200 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-amber-200"
            >
              <X size={19} />
            </Dialog.Close>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  )
}
