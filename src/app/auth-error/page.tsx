// "use client";
// import Link from "next/link";

// export default async function AuthError(
//   {
//   searchParams,
// }: {
//   searchParams: Promise<{ error?: string }>
// }
// ) {
  
//  const params = await searchParams;

//   const rawError = params?.error;
//   const decodedError = decodeURIComponent(rawError || "");
//   const cleanError = decodedError.replace(/^Error:\s*/, "");

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
//       <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 text-center">
//         {/* Icon */}
//         <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100">
//           <svg
//             className="h-6 w-6 text-red-600"
//             fill="none"
//             stroke="currentColor"
//             strokeWidth="2"
//             viewBox="0 0 24 24"
//           >
//             <path
//               strokeLinecap="round"
//               strokeLinejoin="round"
//               d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z"
//             />
//           </svg>
//         </div>

//         {/* Heading */}
//         <h2 className="mt-4 text-xl font-semibold text-gray-900">
//           Login Failed
//         </h2>

//         {/* Error Message */}
//         <p className="mt-2 text-sm text-gray-600">
//           {cleanError || "Something went wrong. Please try again."}
//         </p>

//         {/* Actions */}
//         <div className="mt-6 flex flex-col gap-3">
//           <Link
//             href="/sign-in"
//             className="inline-flex justify-center rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 transition"
//           >
//             Back to Login
//           </Link>

//           <Link
//             href="/"
//             className="text-sm text-gray-500 hover:text-gray-700"
//           >
//             Go to Home
//           </Link>
//         </div>
//       </div>
//     </div>
//   );
// }


"use client";
import Link from "next/link";

export default async function AuthError({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const rawError = params?.error;
  const decodedError = decodeURIComponent(rawError || "");
  const cleanError = decodedError.replace(/^Error:\s*/, "");

  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="w-full max-w-[420px] bg-black border border-purple-800/20 rounded-2xl p-10 text-center relative overflow-hidden">
        
        {/* purple ambient glow */}
        <div className="absolute -top-16 left-1/2 -translate-x-1/2 w-48 h-48 bg-purple-600/10 rounded-full blur-2xl pointer-events-none" />

        {/* icon */}
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 border border-red-500/25 mb-5">
          <svg className="h-6 w-6 text-red-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round"
              d="M12 9v2m0 4h.01M5.07 19h13.86c1.54 0 2.5-1.67 1.73-3L13.73 4c-.77-1.33-2.69-1.33-3.46 0L3.34 16c-.77 1.33.19 3 1.73 3z"/>
          </svg>
        </div>

        <h2 className="text-xl font-semibold text-white/90 tracking-tight">Login Failed</h2>

        {/* error badge */}
        <span className="inline-block mt-3 mb-1 bg-red-500/8 border border-red-500/20 rounded-lg px-3 py-1 text-xs text-red-300 tracking-wide uppercase">
          AUTH_ERROR
        </span>

        <p className="mt-2 mb-6 text-sm leading-relaxed text-white/40">
          {cleanError || "Something went wrong. Please try again."}
        </p>

        <hr className="border-white/[0.07] mb-6" />

        <Link
          href="/sign-in"
          className="flex items-center justify-center gap-2 w-full bg-purple-500/15 hover:bg-purple-500/25 border border-purple-500/35 hover:border-purple-500/55 rounded-xl px-4 py-3 text-sm font-medium text-purple-300 transition-all mb-2"
        >
          ← Back to Login
        </Link>

        <Link href="/" className="block text-sm text-white/25 hover:text-white/50 transition-colors py-2">
          Go to Home
        </Link>
      </div>
    </div>
  );
}