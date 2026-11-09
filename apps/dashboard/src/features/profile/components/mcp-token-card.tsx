import {
  IconCheck,
  IconCopy,
  IconEye,
  IconEyeOff,
  IconKey,
  IconRefresh,
  IconRobot,
  IconAlertCircle,
  IconBrandOpenai,
  IconSparkles
} from '@tabler/icons-react';
import { Button } from '@bas/ui/components/ui/button';
import { Input } from '@bas/ui/components/ui/input';
import { Badge } from '@bas/ui/components/ui/badge';
import { Alert, AlertDescription } from '@bas/ui/components/ui/alert';
import type { DashboardUser } from '@/shared/types';
import { useMcpToken } from '../hooks/use-mcp-token';

interface McpTokenCardProps {
  user: DashboardUser;
}

export function McpTokenCard({ user }: McpTokenCardProps) {
  const model = useMcpToken(user);

  return (
    <div className='mcp-token-card'>
      <div className='mcp-token-header'>
        <div className='mcp-token-icon'>
          <IconRobot aria-hidden='true' />
        </div>
        <div>
          <div className='mcp-token-title-row'>
            <h3>Khóa cá nhân kết nối Trợ lý AI (Claude / ChatGPT)</h3>
            <Badge variant='secondary'>
              <IconSparkles aria-hidden='true' /> Dành cho Moderator
            </Badge>
          </div>
          <p>
            Mã khóa này định danh tài khoản <strong>{user.name}</strong> khi kết nối với Claude Desktop hoặc Custom GPT.
            Mọi bài viết được duyệt hoặc từ chối thông qua AI sẽ tự động ghi nhận minh bạch dưới tên của bạn.
          </p>
        </div>
      </div>

      {model.error && (
        <Alert variant='destructive'>
          <AlertDescription>{model.error}</AlertDescription>
        </Alert>
      )}

      <div className='mcp-key-field-box'>
        <label htmlFor='mcp-key-input' className='profile-eyebrow'>
          MÃ KHÓA API CỦA BẠN (GIỮ BÍ MẬT)
        </label>
        <div className='mcp-input-group'>
          <div className='mcp-input-wrapper'>
            <IconKey className='mcp-input-prefix-icon' aria-hidden='true' />
            <Input
              id='mcp-key-input'
              type={model.showKey ? 'text' : 'password'}
              value={model.displayKey}
              readOnly
              className='mcp-key-input'
            />
            <Button
              type='button'
              variant='ghost'
              size='icon'
              className='mcp-toggle-visibility'
              onClick={() => model.setShowKey(!model.showKey)}
              title={model.showKey ? 'Ẩn khóa' : 'Xem khóa'}
            >
              {model.showKey ? <IconEyeOff aria-hidden='true' /> : <IconEye aria-hidden='true' />}
            </Button>
          </div>

          <Button
            type='button'
            variant='default'
            onClick={model.copyKey}
            className='mcp-copy-btn'
          >
            {model.copiedKey ? (
              <>
                <IconCheck aria-hidden='true' /> Đã sao chép!
              </>
            ) : (
              <>
                <IconCopy aria-hidden='true' /> Sao chép khóa
              </>
            )}
          </Button>

          {model.confirmingRegen ? (
            <div className='mcp-confirm-box'>
              <span className='mcp-confirm-label'>Khóa cũ sẽ hết hiệu lực ngay!</span>
              <Button
                type='button'
                variant='destructive'
                size='sm'
                onClick={model.triggerRegenerate}
                disabled={model.isRegenerating}
              >
                {model.isRegenerating ? 'Đang tạo...' : 'Xác nhận tạo mới'}
              </Button>
              <Button
                type='button'
                variant='ghost'
                size='sm'
                onClick={() => model.setConfirmingRegen(false)}
              >
                Hủy
              </Button>
            </div>
          ) : (
            <Button
              type='button'
              variant='outline'
              onClick={() => model.setConfirmingRegen(true)}
              title='Tạo lại khóa mới nếu nghi ngờ bị lộ'
            >
              <IconRefresh aria-hidden='true' /> Đổi khóa mới
            </Button>
          )}
        </div>
      </div>

      <div className='mcp-quick-setup-grid'>
        {/* Hướng dẫn Claude Desktop */}
        <div className='mcp-setup-card'>
          <div className='mcp-setup-header'>
            <IconRobot aria-hidden='true' />
            <h4>Cấu hình cho Claude Desktop</h4>
          </div>
          <p>
            Mở file <code>claude_desktop_config.json</code> trên máy tính của bạn và dán đoạn cấu hình đã điền sẵn mã khóa của bạn:
          </p>
          <Button
            type='button'
            variant='outline'
            size='sm'
            onClick={model.copyClaudeConfig}
            className='mcp-copy-config-btn'
          >
            {model.copiedConfig ? (
              <>
                <IconCheck aria-hidden='true' /> Đã chép file cấu hình Claude!
              </>
            ) : (
              <>
                <IconCopy aria-hidden='true' /> Sao chép cấu hình Claude Desktop (JSON)
              </>
            )}
          </Button>
        </div>

        {/* Hướng dẫn ChatGPT Custom GPT */}
        <div className='mcp-setup-card'>
          <div className='mcp-setup-header'>
            <IconBrandOpenai aria-hidden='true' />
            <h4>Dùng với ChatGPT (Custom GPT)</h4>
          </div>
          <p>
            Mở Custom GPT kiểm duyệt của team ➔ mục <strong>Authentication</strong> chọn <strong>API Key</strong> ➔ Chọn kiểu <strong>Bearer</strong> và dán mã khóa cá nhân ở trên vào.
          </p>
          <div className='mcp-setup-tip'>
            <IconAlertCircle aria-hidden='true' />
            <span>Mỗi người dùng mã khóa riêng để hệ thống ghi đúng lịch sử ai là người duyệt bài.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
