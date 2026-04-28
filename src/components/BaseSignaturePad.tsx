import React, { useState } from "react";

interface BaseSignaturePadProps {
  existingSignature?: string;
  onUpdateSignature?: (dataUrl: string) => void;
}

export const BaseSignaturePad: React.FC<BaseSignaturePadProps> = ({
  existingSignature,
}) => {
  const [localImage] = useState<string | null>(null);

  const displayImage = localImage || existingSignature;

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden bg-gray-50 flex flex-col items-center justify-center w-full h-full relative">
      {displayImage ? (
        <img
          src={displayImage}
          alt="Tanda Tangan"
          className="w-full h-full object-contain"
        />
      ) : null}
    </div>
  );
};
