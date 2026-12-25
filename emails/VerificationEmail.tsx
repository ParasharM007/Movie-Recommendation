


interface VerificationEmailProps {
  otp: string,
  email:string
}

export default function VerificationEmail({ otp,email }: VerificationEmailProps) {
  const baseUrl = (process.env.NEXTAUTH_URL || "http://localhost:3000").replace(/\/$/, "");
  const verifyUrl = `${baseUrl}/verify-code?otp=${encodeURIComponent(otp)}&email=${encodeURIComponent(email)}`;

  return (
    <div>
      <h1>Welcome, This is OTP for your account verification:- {otp}</h1>
        <a
    href={verifyUrl}
    target="_blank"
  >
    Click here to verify your account
  </a>
    </div>
  );
}