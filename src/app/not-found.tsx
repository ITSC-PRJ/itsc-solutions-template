import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center gap-6 px-6 py-12">
      <div className="space-y-2">
        <p className="text-sm font-medium text-muted-foreground">Lỗi 404</p>
        <h1 className="text-3xl font-bold tracking-tight">
          Không tìm thấy trang
        </h1>
        <p className="text-sm text-muted-foreground">
          Đường dẫn bạn truy cập không tồn tại hoặc đã được di chuyển.
        </p>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/">Về trang chủ</Link>
        </Button>
      </div>
    </main>
  );
}
