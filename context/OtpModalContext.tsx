"use client";

import { createContext, useContext, useState, useCallback } from "react";
import { useRouter } from "next/navigation";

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
  const router = useRouter();

  // Open OTP modal
  const openOtpModal = useCallback(() => {
    setIsOtpOpen(true);
  }, []);

  // Close OTP modal and redirect Home
  const closeOtpModal = useCallback(() => {
    setIsOtpOpen(false);
    router.replace("/");
  }, [router]);

  return (
    <OtpModalContext.Provider
      value={{
        isOtpOpen,
        openOtpModal,
        closeOtpModal,
      }}
    >
      {children}
    </OtpModalContext.Provider>
  );
};

export const useOtpModal = () => useContext(OtpModalContext);
