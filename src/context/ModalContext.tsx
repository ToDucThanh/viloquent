"use client";

import DemoModal from "@/components/ui/DemoModal";
import WaitlistModal from "@/components/ui/WaitlistModal";
import { createContext, ReactNode, useContext, useState } from "react";

type ModalContextValue = {
  openWaitlist: () => void;
  openDemo: () => void;
};

const ModalContext = createContext<ModalContextValue>({
  openWaitlist: () => {},
  openDemo: () => {},
});

export const useModal = () => useContext(ModalContext);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [waitlistOpen, setWaitlistOpen] = useState(false);
  const [demoOpen, setDemoOpen] = useState(false);

  return (
    <ModalContext.Provider
      value={{
        openWaitlist: () => setWaitlistOpen(true),
        openDemo: () => setDemoOpen(true),
      }}
    >
      {children}
      <WaitlistModal isOpen={waitlistOpen} onClose={() => setWaitlistOpen(false)} />
      <DemoModal isOpen={demoOpen} onClose={() => setDemoOpen(false)} />
    </ModalContext.Provider>
  );
}
