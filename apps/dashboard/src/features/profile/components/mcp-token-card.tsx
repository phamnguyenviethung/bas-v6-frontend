import {
  IconCheck,
  IconCopy,
  IconEye,
  IconEyeOff,
  IconKey,
  IconRefresh
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Badge } from '@bas/ui/components/ui/badge';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent
} from '@bas/ui/components/ui/card';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle
} from '@bas/ui/components/ui/alert-dialog';
import type { DashboardUser } from '@/shared/types';
import { useMcpToken } from '../hooks/use-mcp-token';

interface McpTokenCardProps {
  user: DashboardUser;
}

export function McpTokenCard({ user }: McpTokenCardProps) {
  const model = useMcpToken(user);

  return (
    <Card className='mcp-card'>
      <CardHeader>
        <div className='mcp-card-header-inner'>
          <div>
            <CardTitle>Mã khóa API</CardTitle>
            <CardDescription>
              Giữ bí mật mã khóa. Dùng để xác thực trợ lý AI cá nhân.
            </CardDescription>
          </div>
          <Badge variant='outline' className='mcp-status-badge'>
            <span className={model.apiKey ? 'mcp-status-dot active' : 'mcp-status-dot'} aria-hidden='true' />
            {model.apiKey ? 'Đang hoạt động' : 'Chưa có khóa'}
          </Badge>
        </div>
      </CardHeader>

      <CardContent>
        {model.error && (
          <Alert variant='destructive' className='mb-4'>
            <AlertDescription role='alert'>{model.error}</AlertDescription>
          </Alert>
        )}

        <div className='mcp-control-row'>
          <div className='mcp-input-container'>
            <IconKey className='mcp-input-icon' aria-hidden='true' />
            <Input
              id='mcp-key-input'
              type={model.showKey ? 'text' : 'password'}
              value={model.displayKey}
              readOnly
              aria-label='Mã khóa API MCP'
              className='mcp-key-input'
            />
            <Button
              type='button'
              variant='ghost'
              size='icon'
              className='mcp-eye-btn'
              onClick={() => model.setShowKey(!model.showKey)}
              title={model.showKey ? 'Ẩn khóa' : 'Hiện khóa'}
              aria-label={model.showKey ? 'Ẩn khóa' : 'Hiện khóa'}
            >
              {model.showKey ? <IconEyeOff aria-hidden='true' /> : <IconEye aria-hidden='true' />}
            </Button>
          </div>

          <div className='mcp-actions-group'>
            <Button
              type='button'
              variant='default'
              onClick={model.copyKey}
              className='mcp-copy-btn'
              disabled={!model.apiKey}
            >
              {model.copiedKey ? (
                <>
                  <IconCheck aria-hidden='true' />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <IconCopy aria-hidden='true' />
                  <span>Sao chép</span>
                </>
              )}
            </Button>

            <Button
              type='button'
              variant='outline'
              onClick={() => model.setConfirmingRegen(true)}
              className='mcp-regen-btn'
              disabled={model.isRegenerating}
            >
              <IconRefresh className={model.isRegenerating ? 'spin' : undefined} aria-hidden='true' />
              <span>Đổi khóa mới</span>
            </Button>
          </div>
        </div>

        <AlertDialog
          open={model.confirmingRegen}
          onOpenChange={(open) => {
            if (!model.isRegenerating) model.setConfirmingRegen(open);
          }}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Tạo lại mã khóa MCP?</AlertDialogTitle>
              <AlertDialogDescription>
                Mã khóa hiện tại sẽ hết hiệu lực ngay lập tức. Các trợ lý AI đang sử dụng khóa cũ sẽ cần được cập nhật khóa mới.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={model.isRegenerating}>Hủy</AlertDialogCancel>
              <AlertDialogAction
                variant='destructive'
                onClick={(e) => {
                  e.preventDefault();
                  model.triggerRegenerate();
                }}
                disabled={model.isRegenerating}
              >
                {model.isRegenerating ? (
                  <>
                    <IconRefresh className='spin' aria-hidden='true' />
                    <span>Đang tạo...</span>
                  </>
                ) : (
                  <span>Xác nhận đổi khóa</span>
                )}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardContent>
    </Card>
  );
}
