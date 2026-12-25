import React, { useRef, useState } from "react";

type OTPInputProps = {
  length?: number;
  value?: string;
  onComplete: (otp: string) => void;
  onChange?: (otp: string) => void;
};

const toOtpArray = (value: string, length: number) => {
  const otpArray = new Array<string>(length).fill("");
  value
    .slice(0, length)
    .split("")
    .forEach((digit, index) => {
      otpArray[index] = digit;
    });
  return otpArray;
};

export function OTPInput({
  length = 6,
  value = "",
  onComplete,
  onChange,
}: OTPInputProps) {
  // `value` seeds the input (e.g. from an email link); typing is tracked internally.
  const [otp, setOtp] = useState<string[]>(() => toOtpArray(value, length));
  const inputsRef = useRef<(HTMLInputElement | null)[]>([]);

  const emit = (nextOtp: string[]) => {
    const combined = nextOtp.join("");
    onChange?.(combined);
    if (combined.length === length) {
      onComplete?.(combined);
    }
  };

  const handleChange = (value: string, index: number) => {
    if (!/^[0-9]?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < length - 1) {
      inputsRef.current[index + 1]?.focus();
    }

    emit(newOtp);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    const pasteData = e.clipboardData.getData("text").trim().slice(0, length);
    if (pasteData.length !== length || !/^\d+$/.test(pasteData)) return;

    const newOtp: string[] = pasteData.split("");
    setOtp(newOtp);

    inputsRef.current[length - 1]?.focus();
    emit(newOtp);
  };

  return (
   <div className="flex flex-col items-center">
    <div className="flex w-full items-center my-6">
            <div className="flex-1  h-px bg-white" />
            <span className="px-4 text-sm font-bold text-gray-200">OTP</span>
            <div className="flex-1 h-px bg-white" />
          </div>
    {/* <h1 className="text-white m-2 w-9 font-bold">OTP</h1> */}
    <div className="flex gap-3 " onPaste={handlePaste}>
      {otp.map((digit, index) => (
        <input
          key={index}
          type="text"
          
          maxLength={1}
          value={digit}
          ref={(el) =>{
            (inputsRef.current[index] = el)}
          } 

          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className="w-9 md:w-12 h-10 md:h-12 border text-white text-center text-xl rounded-md"
        />
      ))}
    </div>
    
</div>
  );
}
