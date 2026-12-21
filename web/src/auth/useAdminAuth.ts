import { useCognitoAuth } from "./useCognitoAuth";
import { useDevAuth } from "./useDevAuth";
import type { AdminAuth } from "./types";

export const useAdminAuth: () => AdminAuth =
    import.meta.env.VITE_AUTH_MODE === "dev" ? useDevAuth : useCognitoAuth;
