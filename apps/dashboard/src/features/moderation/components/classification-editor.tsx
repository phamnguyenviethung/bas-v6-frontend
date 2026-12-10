import { useEffect, useRef, useState } from 'react';
import { IconLoader2, IconPlus, IconSearch, IconSparkles } from '@tabler/icons-react';
import { CategoryBadge, CategoryIcon, categoryAccentCssVars } from '@/features/categories';
import { Badge } from '@bas/ui/components/ui/badge';
import { Button } from '@bas/ui/components/ui/button';
import { Checkbox } from '@bas/ui/components/ui/checkbox';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@bas/ui/components/ui/dialog';
import { Input } from '@bas/ui/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@bas/ui/components/ui/popover';
import { Skeleton } from '@bas/ui/components/ui/skeleton';
import { QueryError } from '@/shared/components/query-feedback';
import { classificationLabels } from '../classification.constants';
import type { ClassificationEditorModel, ModerationConfession } from '../types';

const aiBadgeVariants = {
  pending: 'warning',
  processing: 'info',
  failed: 'destructive'
} as const;

export function ClassificationEditor({
  item,
  model
}: {
  item: ModerationConfession;
  model?: ClassificationEditorModel;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wasSaving = useRef(false);

  useEffect(() => {
    if (wasSaving.current && model && !model.saving && !model.changed && !model.error) {
      setOpen(false);
      setQuery('');
    }
    wasSaving.current = Boolean(model?.saving);
  }, [model?.saving, model?.changed, model?.error]);

  useEffect(() => {
    setOpen(false);
    setQuery('');
  }, [item.id]);

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      if (model?.saving) return;
      model?.reset();
      setQuery('');
    }
    setOpen(nextOpen);
  };

  const categories = item.categories ?? [];
  const aiStatus = item.classification?.status;
  const showAiStatus = aiStatus === 'pending' || aiStatus === 'processing' || aiStatus === 'failed';
  const normalizedQuery = query.trim().toLowerCase();
  const filteredOptions = model
    ? model.options.filter((category) => !normalizedQuery || category.name.toLowerCase().includes(normalizedQuery))
    : [];

  return (
    <div className='detail-category-control'>
      <div className='detail-category-chips' aria-label='Danh mục confession'>
        {categories.length > 0 ? (
          categories.map((category) => (
            <CategoryBadge key={category.id} category={category} inactiveSuffix=' (ngừng)' />
          ))
        ) : (
          <span className='detail-category-empty-text'>Chưa gán danh mục</span>
        )}

        {showAiStatus && (
          <Badge variant={aiBadgeVariants[aiStatus]}>
            <IconSparkles aria-hidden='true' />
            <span>{classificationLabels[aiStatus]}</span>
          </Badge>
        )}

        {model && (
          <Popover open={open} onOpenChange={handleOpenChange}>
            <PopoverTrigger asChild>
              <Button
                type='button'
                variant='outline'
                size='xs'
                className='detail-category-trigger'
                disabled={model.saving}
                aria-label={categories.length > 0 ? 'Chỉnh danh mục confession' : 'Chọn danh mục confession'}
              >
                <IconPlus aria-hidden='true' />
                <span>{categories.length > 0 ? 'Sửa' : 'Chọn'}</span>
              </Button>
            </PopoverTrigger>
            <PopoverContent className='detail-category-popover' align='start' sideOffset={6}>
              <div className='detail-category-popover-head'>
                <span className='detail-category-popover-title'>Chọn danh mục</span>
                {model.selected.length > 0 && (
                  <span className='detail-category-popover-count'>{model.selected.length} đã chọn</span>
                )}
              </div>

              {model.options.length > 6 && (
                <div className='detail-category-search'>
                  <IconSearch aria-hidden='true' />
                  <Input
                    type='search'
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder='Tìm danh mục…'
                    aria-label='Tìm danh mục'
                    disabled={model.saving}
                  />
                </div>
              )}

              {model.loading ? (
                <div className='detail-category-loading' role='status' aria-label='Đang tải danh mục'>
                  <Skeleton className='h-8 w-full rounded-md' />
                  <Skeleton className='h-8 w-full rounded-md' />
                  <Skeleton className='h-8 w-3/4 rounded-md' />
                </div>
              ) : model.loadError ? (
                <QueryError message={model.loadError} onRetry={model.reload} />
              ) : model.options.length === 0 ? (
                <p className='detail-category-popover-empty'>
                  Chưa có danh mục active. Admin có thể thêm ở “Danh mục CFS”.
                </p>
              ) : filteredOptions.length === 0 ? (
                <p className='detail-category-popover-empty'>Không tìm thấy danh mục phù hợp.</p>
              ) : (
                <div
                  className='detail-category-list'
                  role='group'
                  aria-label='Danh sách danh mục'
                  onWheel={(event) => event.stopPropagation()}
                  onTouchMove={(event) => event.stopPropagation()}
                >
                  {filteredOptions.map((category) => {
                    const checked = model.selected.includes(category.id);
                    const accentVars = category.isActive ? categoryAccentCssVars(category.color) : undefined;
                    return (
                      <label
                        key={category.id}
                        htmlFor={`cfs-category-${category.id}`}
                        className='detail-category-option'
                        data-checked={checked || undefined}
                      >
                        <Checkbox
                          id={`cfs-category-${category.id}`}
                          checked={checked}
                          disabled={model.saving}
                          onCheckedChange={(nextChecked) => model.toggle(category.id, nextChecked === true)}
                        />
                        <span
                          className='detail-category-option-icon'
                          data-cat-accent={accentVars ? 'true' : undefined}
                          style={accentVars}
                        >
                          <CategoryIcon icon={category.icon} />
                        </span>
                        <span className='detail-category-option-name'>
                          {category.name}
                          {category.isActive ? '' : ' (ngừng hoạt động)'}
                        </span>
                      </label>
                    );
                  })}
                </div>
              )}

              {model.error && (
                <p className='inline-error detail-inline-feedback' role='alert'>
                  {model.error}
                </p>
              )}

              <div className='detail-category-popover-footer'>
                <Button
                  type='button'
                  variant='ghost'
                  size='xs'
                  className='detail-category-ai-btn'
                  onClick={() => {
                    handleOpenChange(false);
                    model.askRetry();
                  }}
                  disabled={!model.canRetry || model.saving}
                  title='Phân loại lại bằng AI'
                >
                  <IconSparkles aria-hidden='true' />
                  <span>AI phân loại lại</span>
                </Button>
                <div className='detail-category-popover-actions'>
                  <Button
                    type='button'
                    variant='ghost'
                    size='xs'
                    onClick={() => handleOpenChange(false)}
                    disabled={model.saving}
                  >
                    Hủy
                  </Button>
                  <Button
                    type='button'
                    size='xs'
                    onClick={model.save}
                    disabled={!model.changed || model.saving || model.loading || Boolean(model.loadError)}
                  >
                    {model.saving && <IconLoader2 className='spin' aria-hidden='true' />}
                    <span>{model.saving ? 'Đang lưu…' : 'Lưu'}</span>
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>

      {item.classification?.error && (
        <p role='status' className='detail-property-note'>
          {item.classification.error}
        </p>
      )}
      {model?.notice && !open && (
        <p role='status' className='inline-success detail-inline-feedback'>
          {model.notice}
        </p>
      )}

      {model && (
        <Dialog
          open={model.confirmRetry}
          onOpenChange={(nextOpen) => {
            if (!nextOpen) model.cancelRetry();
          }}
        >
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Phân loại lại bằng AI?</DialogTitle>
              <DialogDescription>
                Kết quả mới sẽ thay thế danh mục hiện tại khi xử lý thành công. Thay đổi chưa lưu sẽ được bỏ qua.
              </DialogDescription>
            </DialogHeader>
            {model.error && (
              <p role='alert' className='inline-error'>
                {model.error}
              </p>
            )}
            <DialogFooter>
              <Button variant='outline' disabled={model.saving} onClick={model.cancelRetry}>
                Hủy
              </Button>
              <Button disabled={model.saving} onClick={model.retry}>
                {model.saving ? 'Đang gửi…' : 'Phân loại lại'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}
