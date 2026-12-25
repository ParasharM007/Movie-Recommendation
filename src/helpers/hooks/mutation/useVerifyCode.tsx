import { ErrorType } from "@/types/ErrorType";
import { ExpectedResponse } from "@/types/ExpectedResponse";
import { useMutation } from "@tanstack/react-query";
import axios, { AxiosError, AxiosResponse } from "axios";
import { toast } from "sonner";

type responseData = {
  isVerified: boolean;
};

type payLoad = {
  email: string;
  code: string;
};

export const useVerifyCode = () => {
  return useMutation<
    ExpectedResponse<responseData>,
    AxiosError<ErrorType>,
    payLoad
  >({
    mutationFn: async ({ email, code }: payLoad) => {
      const res: AxiosResponse = await axios.post(`/api/verify-code`, {
        email,
        code,
      });
      return res.data;
    },
    onError: (err) => {
      toast.error("Verification failed", {
        description:
          err.response?.data?.message ||
          err.message ||
          "Something went wrong while verifying your email",
      });
    },
  });
};
