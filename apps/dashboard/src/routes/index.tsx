import { Badge } from '@bas/ui/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@bas/ui/components/ui/card';
import {
  IconArrowUpRight,
  IconInbox,
  IconLayoutDashboard,
  IconLock,
  IconMessageCircle,
  IconShieldCheck,
} from '@tabler/icons-react';
import { createFileRoute } from '@tanstack/react-router';

export const Route = createFileRoute('/')({ component: DashboardHome });

function DashboardHome() {
  return (
    <div className="bg-muted/40 text-foreground min-h-dvh">
      <header className="bg-background border-border flex items-center justify-between border-b px-5 py-4 sm:px-8">
        <a href="#overview" className="flex items-center gap-3" aria-label="BAS dashboard">
          <span className="bg-primary text-primary-foreground grid size-10 place-items-center rounded-xl">
            <IconMessageCircle aria-hidden="true" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-semibold tracking-tight">BAS</span>
            <span className="text-muted-foreground text-xs">Moderation workspace</span>
          </span>
        </a>

        <a
          href="http://localhost:5173"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors"
        >
          Mở trang Confessions
          <IconArrowUpRight aria-hidden="true" />
        </a>
      </header>

      <main id="overview" className="mx-auto grid w-full max-w-7xl gap-8 px-5 py-10 sm:px-8 lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-12 lg:py-14">
        <aside className="flex flex-col gap-2">
          <p className="text-muted-foreground px-3 pb-2 text-xs font-semibold tracking-[0.16em] uppercase">
            Không gian làm việc
          </p>
          <a
            href="#overview"
            aria-current="page"
            className="bg-primary/10 text-primary flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium"
          >
            <IconLayoutDashboard aria-hidden="true" />
            Tổng quan
          </a>
          <a
            href="#queue"
            className="text-muted-foreground hover:bg-background hover:text-foreground flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors"
          >
            <IconInbox aria-hidden="true" />
            Hàng chờ confession
          </a>
          <div className="border-border mt-auto hidden border-t px-3 pt-5 text-xs leading-relaxed text-muted-foreground lg:block">
            BAS Confessions<br />
            Khu vực dành cho quản trị viên
          </div>
        </aside>

        <section className="flex min-w-0 flex-col gap-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col gap-2">
              <p className="text-primary text-sm font-medium">Bảng điều khiển</p>
              <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Quản lý confession</h1>
              <p className="text-muted-foreground max-w-2xl leading-relaxed">
                Theo dõi nội dung gửi lên và quản lý hoạt động cộng đồng tại một nơi.
              </p>
            </div>
            <Badge variant="outline" className="gap-1.5 self-start sm:self-auto">
              <IconLock aria-hidden="true" />
              Khu vực quản trị
            </Badge>
          </div>

          <Card id="queue" className="min-h-80 justify-center">
            <CardHeader className="mx-auto max-w-xl items-center text-center">
              <span className="bg-primary/10 text-primary mb-2 grid size-14 place-items-center rounded-2xl">
                <IconInbox aria-hidden="true" size={26} />
              </span>
              <CardTitle className="text-xl">Hàng chờ confession</CardTitle>
              <CardDescription className="max-w-md leading-relaxed">
                Đăng nhập bằng tài khoản nhân viên để xem nội dung và các thao tác kiểm duyệt. Số liệu sẽ được tải từ backend khi phiên quản trị được kết nối.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Badge variant="secondary">Chưa kết nối phiên quản trị</Badge>
            </CardContent>
          </Card>

          <div className="text-muted-foreground flex items-start gap-2 text-sm leading-relaxed">
            <IconShieldCheck aria-hidden="true" className="mt-0.5 shrink-0" />
            Nội dung quản trị chỉ hiển thị sau khi đăng nhập và được backend xác thực quyền nhân viên.
          </div>
        </section>
      </main>
    </div>
  );
}
