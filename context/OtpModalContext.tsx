"use client";

import { createContext, useContext, useState } from "react";

interface OtpModalContextType {
  isOtpOpen: boolean;
  openOtpModal: () => void;
  closeOtpModal: () => void;
}

const OtpModalContext = createContext<OtpModalContextType>({
  isOtpOpen: false,
  openOtpModal: () => {},
  closeOtpModal: () => {},
});

export const OtpModalProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isOtpOpen, setIsOtpOpen] = useState(false);

  const openOtpModal = () => setIsOtpOpen(true);
  const closeOtpModal = () => setIsOtpOpen(false);

  return (
    <OtpModalContext.Provider
      value={{ isOtpOpen, openOtpModal, closeOtpModal }}
    >
      {children}
    </OtpModalContext.Provider>
  );
};

export const useOtpModal = () => useContext(OtpModalContext);
