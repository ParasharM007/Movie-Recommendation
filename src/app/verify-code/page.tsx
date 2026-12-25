"use client";

import { useVerifyCode } from "@/helpers/hooks/mutation/useVerifyCode";
import { OTPInput } from "@/helpers/sendOTP";
import { CheckCircle2, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { toast } from "sonner";

function VerifyCodeForm() {
  const searchParams = useSearchParams();
  const [email, setEmail] = useState(searchParams.get("email") || "");
  const [code, setCode] = useState(searchParams.get("otp") || "");
  const [verified, setVerified] = useState(false);
  const { mutate, isPending } = useVerifyCode();
  const router = useRouter()
  

  useEffect(()=>{
    if(!verified) return;
      const timerId = setTimeout(()=>{
        router.replace(`/genres-selection`)
          },5000)

      return () => {
      clearTimeout(timerId);
    };
  },[verified])

  const handleSubmit = () => {
    if (isPending) return;
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !code) {
      toast.error("Details missing", {
        description: "Please provide your email and the 6-digit verification code",
      });
      return;
    }

    if (!/^\d{6}$/.test(code)) {
      toast.error("Invalid code", {
        description: "Please enter the complete 6-digit code",
      });
      return;
    }

    mutate(
      { email: trimmedEmail, code },
      {
        onSuccess: (res) => {
          if (res.success) {
            setVerified(true);
            toast("Account verified", {
              description:
                res.message || "Your email has been verified successfully",
              }
              
          );
         
          } else {
            toast.error("Verification failed", {
              description: res.message || "Invalid verification code",
            });
          }
        },
      },
    );
  };

  if (verified) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="w-full max-w-md bg-black border border-gray-500 rounded-2xl shadow-lg p-8 text-center">
          <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-green-400" />
          <h1 className="text-2xl font-bold text-white mb-2">
            Account Verified
          </h1>
          <p className="text-sm text-gray-300 mb-6">
            Your email has been verified successfully.
          </p>
          <p className="text-md text-gray-300 mb-6">
          Redirecting to choose your genres...
          </p>
            
         
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-black border border-gray-500 rounded-2xl shadow-lg p-8">
        <h1 className="text-2xl font-bold text-white text-center mb-2">
          Verify your email
        </h1>
        <p className="text-center text-sm text-gray-300 mb-6">
          {email ? (
            <>
              We sent a 6-digit code to{" "}
              <span className="text-purple-400 font-medium">{email}</span>
            </>
          ) : (
            "Enter your email and the 6-digit verification code we sent you"
          )}
        </p>

        <form
          className="space-y-4"
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmit()
          }}
        >
          <input
            type="email"
            placeholder="Email"
            className="w-full border text-white rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-white"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <OTPInput
            length={6}
            value={code}
            onChange={setCode}
            onComplete={setCode}
          />

          <button
            type="submit"
            disabled={isPending}
            className="w-full cursor-pointer border border-white bg-white font-medium text-black py-2 rounded-lg hover:bg-black hover:text-white transition disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isPending ? (
              <div className="flex justify-center items-center">
                Verifying... <Loader2 className="animate-spin ml-1" />
              </div>
            ) : (
              "Verify email"
            )}
          </button>
        </form>

        <p className="text-center text-sm text-gray-300 mt-6">
          Wrong email or code expired?{" "}
          <Link href="/sign-up" className="text-purple-400 font-medium">
            Sign up again
          </Link>{" "}
          to get a new code.
        </p>
        <p className="text-center text-sm text-gray-300 mt-2">
          Already verified?{" "}
          <Link href="/sign-in" className="text-purple-400 font-medium">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function VerifyCodePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="w-full max-w-md bg-black border border-gray-500 rounded-2xl shadow-lg p-8 flex justify-center">
            <Loader2 className="animate-spin text-white" />
          </div>
        </div>
      }
    >
      <VerifyCodeForm />
    </Suspense>
  );
}
