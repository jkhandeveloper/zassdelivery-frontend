"use client";

import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import * as React from "react";
import { toast } from "sonner";

import { useAuth } from "@/components/providers/auth-provider";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { ApiError } from "@/lib/api-client";
import { userApi } from "@/lib/api/users";

const CONFIRMATION = "DELETE";

/**
 * Deletes the signed-in account, or sends someone to sign in first.
 *
 * Asks for a typed word rather than the password: there is no way to reset a
 * forgotten password, and someone signed in by SMS code must still get out.
 */
export function DeleteAccountForm() {
  const { user, isReady, isAuthenticated, leaveDeletedAccount } = useAuth();
  const [typed, setTyped] = React.useState("");

  const remove = useMutation({
    mutationFn: () => userApi.deleteAccount(typed.trim()),
    onSuccess: (result) => {
      toast.success(result.message);
      leaveDeletedAccount();
    },
    onError: (error) => {
      toast.error(error instanceof ApiError ? error.message : "Couldn't delete your account.");
    },
  });

  if (!isReady) {
    return <Skeleton className="h-40 w-full" />;
  }

  if (!isAuthenticated) {
    return (
      <section className="flex flex-col items-start gap-3 rounded-[var(--radius-panel)] border border-border-subtle bg-surface p-5">
        <h2 className="text-xl">Sign in to continue</h2>
        <p className="text-secondary">
          We need to know the account is yours. If you can&apos;t sign in,{" "}
          <Link href="/contact" className="font-semibold text-brand">
            contact us
          </Link>{" "}
          from the phone number on the account and we&apos;ll delete it for you.
        </p>
        <Button asChild>
          <Link href="/login?next=/delete-account">Sign in</Link>
        </Button>
      </section>
    );
  }

  return (
    <form
      className="flex flex-col gap-4 rounded-[var(--radius-panel)] border border-border-subtle bg-surface p-5"
      onSubmit={(event) => {
        event.preventDefault();
        remove.mutate();
      }}
    >
      <h2 className="text-xl">Delete {user?.fullName}&apos;s account</h2>
      <p className="text-secondary">
        Any order still in progress has to finish first. Unpaid platform fees on a business you own
        are cancelled.
      </p>

      <Field label={`Type ${CONFIRMATION} to confirm`} htmlFor="delete-account-confirm">
        <Input
          id="delete-account-confirm"
          autoComplete="off"
          value={typed}
          onChange={(event) => setTyped(event.target.value)}
        />
      </Field>

      <Button
        type="submit"
        variant="danger"
        className="self-start"
        loading={remove.isPending}
        loadingLabel="Deleting your account…"
        disabled={typed.trim() !== CONFIRMATION}
      >
        Delete my account permanently
      </Button>
    </form>
  );
}
