import { Skeleton } from "@/components/ui/skeleton";
import { LoginForm } from "./login-form";

type LoginSearchParams = {
  next?: string | string[];
  confirmed?: string | string[];
  error?: string | string[];
  reset?: string | string[];
};

type LoginContentProps = {
  searchParams: Promise<LoginSearchParams>;
};

function firstValue(value: string | string[] | undefined): string | null {
  return typeof value === "string" ? value : value?.[0] ?? null;
}

export async function LoginContent({ searchParams }: LoginContentProps) {
  const query = await searchParams;
  const confirmationError = firstValue(query.error) === "confirm_failed";
  const confirmedCheck = firstValue(query.confirmed) === "check";
  const passwordReset = firstValue(query.reset) === "success";
  const notice = passwordReset
    ? "Your password was updated. Log in with your new password."
    : confirmationError
    ? "That confirmation link did not work. Please log in or request a new one."
    : confirmedCheck
      ? "If you have confirmed your email, you can log in now."
      : null;

  return <LoginForm next={firstValue(query.next)} notice={notice} />;
}

export function LoginContentSkeleton() {
  return (
    <div aria-hidden="true" className="grid gap-5">
      <div className="grid gap-2">
        <Skeleton className="h-5 w-32" />
        <Skeleton className="h-11 w-full" />
      </div>
      <div className="grid gap-2">
        <Skeleton className="h-5 w-20" />
        <Skeleton className="h-11 w-full" />
      </div>
      <Skeleton className="h-5 w-28" />
      <div className="grid gap-2">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-16 w-full max-w-72" />
      </div>
      <Skeleton className="h-12 w-full" />
      <Skeleton className="mx-auto h-5 w-48" />
    </div>
  );
}
