"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: ErrorPageProps) {
  useEffect(() => {
    console.error("App Router error boundary caught:", error);
  }, [error]);

  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-6 py-12">
      <div className="rounded-lg border border-destructive/30 bg-card p-5 text-card-foreground shadow-sm">
        <p className="text-sm font-medium text-destructive">Đã xảy ra lỗi</p>
        <h1 className="mt-1 text-2xl font-bold tracking-tight">
          Không thể tải nội dung trang
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Ứng dụng gặp sự cố ngoài dự kiến. Bạn có thể thử tải lại thao tác hoặc
          quay về trang chủ.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button type="button" onClick={reset}>
          Thử lại
        </Button>
        <Button variant="outline" asChild>
          <Link href="/">Về trang chủ</Link>
        </Button>
      </div>
    </main>
  );
}
