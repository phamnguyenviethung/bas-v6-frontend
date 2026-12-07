import {
  IconChevronRight,
  IconHelp,
  IconLayoutGrid,
  IconListCheck,
  IconMenu2,
  IconMoon,
  IconPalette,
  IconSun,
  IconTags,
  IconUserCircle,
  IconUsers
} from '@tabler/icons-react';
import { DashboardBrand } from '@/shared/components/dashboard-brand';
import { DashboardDecoration } from '@/shared/theme/theme-decoration';
import type { Appearance } from '../types';

type Props = {
  values: Appearance;
  mode: 'light' | 'dark';
  mobile: boolean;
};

export function DashboardPreview({ values, mode, mobile }: Props) {
  const decorationOverride = {
    appearance: values,
    animate: values.decorEnabled && values.effectsEnabled
  };

  return (
    <div
      className='dashboard-preview-frame'
      data-dashboard-theme={values.themeId}
      data-dashboard-mode={mode}
      data-dashboard-decor={values.decorEnabled ? 'on' : 'off'}
      data-mobile={mobile}
    >
      {!mobile && (
        <aside className='dashboard-preview-sidebar' aria-hidden='true'>
          <div className='sidebar-content'>
            <DashboardDecoration slot='sidebar-body' override={decorationOverride} />
            <div className='sidebar-header'>
              <DashboardDecoration slot='sidebar-header' override={decorationOverride} />
              <span className='dashboard-brand'>
                <DashboardBrand decorationOverride={decorationOverride} />
              </span>
            </div>
            <div className='sidebar-nav'>
              <ul className='sidebar-items'>
                <li>
                  <span className='sidebar-item'>
                    <IconLayoutGrid />
                    <span>Trang chủ</span>
                  </span>
                </li>
                <li>
                  <span className='sidebar-item'>
                    <IconUserCircle />
                    <span>Hồ sơ</span>
                  </span>
                </li>
              </ul>
              <div className='sidebar-group'>
                <p className='sidebar-label'>Nội dung</p>
                <ul className='sidebar-items'>
                  <li>
                    <span className='sidebar-item' aria-current='page'>
                      <IconListCheck />
                      <span>Duyệt bài</span>
                    </span>
                  </li>
                  <li>
                    <span className='sidebar-item'>
                      <IconHelp />
                      <span>FAQs</span>
                    </span>
                  </li>
                  <li>
                    <span className='sidebar-item'>
                      <IconTags />
                      <span>Danh mục</span>
                    </span>
                  </li>
                </ul>
              </div>
              <div className='sidebar-group'>
                <p className='sidebar-label'>Hệ thống</p>
                <ul className='sidebar-items'>
                  <li>
                    <span className='sidebar-item'>
                      <IconUsers />
                      <span>Nhân sự</span>
                    </span>
                  </li>
                  <li>
                    <span className='sidebar-item'>
                      <IconPalette />
                      <span>Giao diện</span>
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div className='sidebar-credit'>
              <span>{__APP_VERSION__}</span>
              <DashboardDecoration slot='sidebar-credit' override={decorationOverride} />
            </div>
          </div>
        </aside>
      )}
      <div className='dashboard-preview-body'>
        <header className='dashboard-topbar dashboard-preview-topbar' aria-hidden='true'>
          <DashboardDecoration slot='topbar' override={decorationOverride} />
          <div className='dashboard-topbar-start'>
            {mobile ? (
              <>
                <span className='dashboard-preview-icon-btn'>
                  <IconMenu2 />
                </span>
                <DashboardBrand decorationOverride={decorationOverride} />
              </>
            ) : (
              <div className='dashboard-breadcrumb'>
                <span>Workspace</span>
                <IconChevronRight />
                <strong>Duyệt bài</strong>
              </div>
            )}
          </div>
          <div className='dashboard-topbar-actions'>
            <span className='dashboard-preview-icon-btn'>{mode === 'dark' ? <IconSun /> : <IconMoon />}</span>
            <span className='dashboard-preview-avatar'>BA</span>
            {!mobile && <span className='header-account-nickname'>Admin</span>}
          </div>
        </header>
        <div className='dashboard-preview-main' aria-hidden='true'>
          <div className='dashboard-preview-welcome'>
            <DashboardDecoration slot='welcome-banner' override={decorationOverride} />
            <div className='dashboard-preview-welcome-copy'>
              <span className='dashboard-preview-welcome-badge'>Tiếng Việt</span>
              <strong>Xin chào, Admin!</strong>
              <span>Hàng chờ confession và trạng thái xử lý mới nhất.</span>
              <div className='dashboard-preview-welcome-actions'>
                <span className='dashboard-preview-cta' data-slot='button' data-variant='default'>
                  Duyệt bài
                </span>
                <span className='dashboard-preview-outline-btn' data-slot='button' data-variant='outline'>
                  Tải lại
                </span>
              </div>
            </div>
          </div>
          <div className='dashboard-preview-stats'>
            <div className='dashboard-preview-stat'>
              <span>Chờ duyệt</span>
              <strong>18</strong>
            </div>
            <div className='dashboard-preview-stat'>
              <span>Đã duyệt hôm nay</span>
              <strong>42</strong>
            </div>
            <div className='dashboard-preview-stat'>
              <span>Tổng trong tuần</span>
              <strong>216</strong>
            </div>
          </div>
          <div className='dashboard-preview-table'>
            <div className='dashboard-preview-table-head'>
              <span>Nội dung mẫu</span>
              <span>Trạng thái</span>
            </div>
            <div className='dashboard-preview-row'>
              <div>
                <strong>#CFS-4821 · Chúc mọi người mùa cuối năm thật ấm áp</strong>
                <span>Gửi 12 phút trước · Học tập &amp; Đời sống</span>
              </div>
              <span className='dashboard-preview-pill dashboard-preview-pill-pending'>Chờ duyệt</span>
            </div>
            <div className='dashboard-preview-row'>
              <div>
                <strong>#CFS-4820 · Cảm ơn đội ngũ BAS đã giữ góc nhỏ này luôn vui</strong>
                <span>Gửi 35 phút trước · Cảm xúc</span>
              </div>
              <span className='dashboard-preview-pill dashboard-preview-pill-published'>Đã đăng</span>
            </div>
            <div className='dashboard-preview-row'>
              <div>
                <strong>#CFS-4819 · Chia sẻ kinh nghiệm ôn thi cuối kỳ siêu nhẹ nhàng</strong>
                <span>Gửi 1 giờ trước · Học tập</span>
              </div>
              <span className='dashboard-preview-pill dashboard-preview-pill-published'>Đã đăng</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
