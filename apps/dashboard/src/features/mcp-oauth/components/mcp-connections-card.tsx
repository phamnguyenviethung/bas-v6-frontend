import { formatDateTime } from '@bas/utils';
import { IconCheck, IconCopy, IconLink, IconPlugConnected, IconRefresh, IconTrash } from '@tabler/icons-react';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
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
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@bas/ui/components/ui/card';
import { Input } from '@bas/ui/components/ui/input';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { useMcpConnections } from '../hooks/use-mcp-connections';

export function McpConnectionsCard() {
  const model = useMcpConnections();

  return (
    <div className='mcp-oauth-stack'>
      <Card className='mcp-card'>
        <CardHeader>
          <div className='mcp-card-header-inner'>
            <div>
              <CardTitle>URL máy chủ MCP</CardTitle>
              <CardDescription>
                Dán URL này vào Claude, Cursor, ChatGPT, VS Code hoặc Antigravity — trình duyệt sẽ tự mở để đăng nhập và
                cấp quyền bằng tài khoản BAS của bạn.
              </CardDescription>
            </div>
            <Badge variant='outline' className='mcp-status-badge'>
              <span className='mcp-status-dot active' aria-hidden='true' />
              OAuth 2.1 tự động
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {model.copyError && (
            <Alert variant='destructive' className='mb-4'>
              <AlertDescription role='alert'>{model.copyError}</AlertDescription>
            </Alert>
          )}
          <div className='mcp-control-row'>
            <div className='mcp-input-container'>
              <IconLink className='mcp-input-icon' aria-hidden='true' />
              <Input
                id='mcp-server-url-input'
                type='text'
                value={model.serverUrl}
                readOnly
                aria-label='URL máy chủ MCP'
                className='mcp-url-input'
              />
            </div>
            <div className='mcp-actions-group'>
              <Button type='button' variant='default' onClick={model.copyServerUrl} className='mcp-copy-btn'>
                {model.copiedUrl ? (
                  <>
                    <IconCheck aria-hidden='true' />
                    <span>Đã sao chép</span>
                  </>
                ) : (
                  <>
                    <IconCopy aria-hidden='true' />
                    <span>Sao chép URL</span>
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className='mcp-card'>
        <CardHeader>
          <div className='mcp-card-header-inner'>
            <div>
              <CardTitle>Ứng dụng AI đã kết nối</CardTitle>
              <CardDescription>
                Danh sách ứng dụng đang có quyền gọi MCP bằng tài khoản của bạn. Thu hồi bất kỳ lúc nào để ngắt kết nối
                ngay lập tức.
              </CardDescription>
            </div>
            <div className='mcp-connections-header-tools'>
              <Badge variant='secondary'>{model.connections.length} kết nối</Badge>
              <Button
                type='button'
                variant='ghost'
                size='icon'
                onClick={model.refresh}
                disabled={model.refreshing || model.loading}
                aria-label='Làm mới danh sách kết nối MCP'
              >
                <IconRefresh className={model.refreshing ? 'spin' : undefined} aria-hidden='true' />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {model.errorMessage && (
            <Alert variant='destructive' className='mb-4'>
              <AlertDescription role='alert'>{model.errorMessage}</AlertDescription>
            </Alert>
          )}

          {model.loading ? (
            <div className='mcp-connections-skeleton' role='status'>
              <span className='sr-only'>Đang tải danh sách ứng dụng đã kết nối</span>
              <Skeleton className='h-16 w-full' />
              <Skeleton className='h-16 w-full' />
            </div>
          ) : model.connections.length === 0 ? (
            <div className='mcp-connections-empty'>
              <IconPlugConnected aria-hidden='true' />
              <p>Chưa có ứng dụng AI nào được kết nối. Hãy thêm URL phía trên vào trợ lý AI của bạn để bắt đầu.</p>
            </div>
          ) : (
            <ul className='mcp-connections-list'>
              {model.connections.map((item) => (
                <li key={item.id} className='mcp-connection-row'>
                  <div className='mcp-connection-info'>
                    <div className='mcp-connection-title'>
                      <strong>{item.clientName}</strong>
                      <Badge variant='outline'>{item.scope}</Badge>
                    </div>
                    <div className='mcp-connection-meta'>
                      <span>Cấp quyền: {formatDateTime(item.createdAt)}</span>
                      <span>
                        {item.lastUsedAt ? `Dùng gần nhất: ${formatDateTime(item.lastUsedAt)}` : 'Chưa có lượt gọi nào'}
                      </span>
                    </div>
                  </div>
                  <Button
                    type='button'
                    variant='outline'
                    onClick={() => model.setConfirmingConnection(item)}
                    disabled={model.revokingId === item.id}
                  >
                    <IconTrash aria-hidden='true' />
                    <span>Thu hồi</span>
                  </Button>
                </li>
              ))}
            </ul>
          )}

          <AlertDialog
            open={model.confirmingConnection !== null}
            onOpenChange={(open) => {
              if (!open) model.setConfirmingConnection(null);
            }}
          >
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>
                  Thu hồi quyền truy cập của {model.confirmingConnection?.clientName}?
                </AlertDialogTitle>
                <AlertDialogDescription>
                  Token của ứng dụng này sẽ bị vô hiệu hóa ngay lập tức. Nếu muốn dùng lại, ứng dụng sẽ cần đăng nhập và
                  xin cấp quyền lại từ đầu.
                </AlertDialogDescription>
              </AlertDialogHeader>
              {model.revokeError && (
                <Alert variant='destructive'>
                  <AlertDescription role='alert'>{model.revokeError}</AlertDescription>
                </Alert>
              )}
              <AlertDialogFooter>
                <AlertDialogCancel disabled={model.revokingId !== null}>Hủy</AlertDialogCancel>
                <AlertDialogAction
                  variant='destructive'
                  onClick={(e) => {
                    e.preventDefault();
                    model.confirmRevoke();
                  }}
                  disabled={model.revokingId !== null}
                >
                  {model.revokingId !== null ? 'Đang thu hồi…' : 'Xác nhận thu hồi'}
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
