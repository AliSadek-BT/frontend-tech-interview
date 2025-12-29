import React, { useEffect, useRef } from "react"
import { createPortal } from "react-dom"

type TProps = {
    open : boolean,
    onClose : () => void,
    children : React.ReactNode
}

function Dialog({children, open, onClose
} : TProps) {

const handleClose = () => {
    onClose()
}
if(!open) return null
  return (
    createPortal(
    <DialogOverlay>
        <DialogContent onClose={handleClose}>{children}</DialogContent>
    </DialogOverlay>, document.body)
    
  )
}

type TOverlayProps = {
    children : React.ReactNode
}

const DialogOverlay = ({children} : TOverlayProps) => {
return (
    <div className="w-full h-full bg-black opacity-15 flex items-center justify-center z-10">
        {children}
    </div>
)
}

const DialogContent = ({children , onClose} : {children  : React.ReactNode, onClose : () => void}) => {
    const ref = useRef(null);
    useCLickOutside(ref, onClose)
    return (
        <div ref = {ref} className="w-3xs h-60 bg-white">{children}</div>
    )
}

const useCLickOutside = (ref, handler) => {
    useEffect(() => {
    
    function handleClickOutside(event : any) {
      if (ref.current && !ref.current.contains(event.target)) {
        handler();
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [ref, handler]);
}

export default Dialog