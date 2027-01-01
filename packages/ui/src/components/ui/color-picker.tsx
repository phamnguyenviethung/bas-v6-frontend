import * as React from 'react';
import { cn } from 'cn';
import {
  Button as AriaButton,
  ColorArea as AriaColorArea,
  ColorField as AriaColorField,
  ColorPicker as AriaColorPicker,
  ColorSlider as AriaColorSlider,
  ColorSwatch as AriaColorSwatch,
  ColorThumb,
  Dialog,
  DialogTrigger,
  Group,
  Input,
  Popover,
  SliderTrack,
  parseColor,
  type Color,
} from 'react-aria-components';

export { parseColor };
export type { Color };

function ColorSwatch({
  className,
  size = 'sm',
  ...props
}: React.ComponentProps<typeof AriaColorSwatch> & { size?: 'xs' | 'sm' }) {
  return (
    <AriaColorSwatch
      data-slot="color-swatch"
      className={cn(
        'inline-block shrink-0 rounded-md border border-border',
        size === 'xs' ? 'size-3.5' : 'size-5',
        className,
      )}
      {...props}
    />
  );
}

function ColorArea({ className, ...props }: React.ComponentProps<typeof AriaColorArea>) {
  return (
    <AriaColorArea
      data-slot="color-area"
      className={cn('h-32 w-full rounded-lg', className)}
      {...props}
    />
  );
}
ColorArea.Thumb = function ColorAreaThumb({
  className,
  ...props
}: React.ComponentProps<typeof ColorThumb>) {
  return (
    <ColorThumb
      data-slot="color-area-thumb"
      className={cn('size-5 rounded-full border-2 border-white shadow-md cursor-grab active:cursor-grabbing', className)}
      {...props}
    />
  );
};

function ColorSlider({ className, ...props }: React.ComponentProps<typeof AriaColorSlider>) {
  return (
    <AriaColorSlider
      data-slot="color-slider"
      className={cn('flex flex-col gap-1 px-1', className)}
      {...props}
    />
  );
}
ColorSlider.Track = function ColorSliderTrack({
  className,
  ...props
}: React.ComponentProps<typeof SliderTrack>) {
  return (
    <SliderTrack
      data-slot="color-slider-track"
      className={cn('relative h-4 rounded-md', className)}
      {...props}
    />
  );
};
ColorSlider.Thumb = function ColorSliderThumb({
  className,
  ...props
}: React.ComponentProps<typeof ColorThumb>) {
  return (
    <ColorThumb
      data-slot="color-slider-thumb"
      className={cn('top-1/2 -translate-y-1/2 size-5 rounded-full border-2 border-white shadow-md cursor-grab active:cursor-grabbing', className)}
      {...props}
    />
  );
};

function ColorField({ className, ...props }: React.ComponentProps<typeof AriaColorField>) {
  return (
    <AriaColorField
      data-slot="color-field"
      className={cn('flex flex-col gap-1', className)}
      {...props}
    />
  );
}
ColorField.Group = function ColorFieldGroup({
  className,
  ...props
}: React.ComponentProps<typeof Group>) {
  return (
    <Group
      data-slot="color-field-group"
      className={cn(
        'flex h-9 items-center gap-2 rounded-lg border border-input bg-transparent px-2.5',
        className,
      )}
      {...props}
    />
  );
};
ColorField.Prefix = function ColorFieldPrefix({
  className,
  ...props
}: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="color-field-prefix"
      className={cn('flex shrink-0 items-center', className)}
      {...props}
    />
  );
};
ColorField.Input = function ColorFieldInput({
  className,
  ...props
}: React.ComponentProps<typeof Input>) {
  return (
    <Input
      data-slot="color-field-input"
      className={cn('w-full flex-1 bg-transparent text-sm outline-none', className)}
      {...props}
    />
  );
};

function ColorPickerRoot({
  ...props
}: React.ComponentProps<typeof AriaColorPicker>) {
  return <AriaColorPicker {...props} />;
}

function ColorPicker({
  children,
  ...props
}: Omit<React.ComponentProps<typeof AriaColorPicker>, 'children'> & {
  children: React.ReactNode;
}) {
  return (
    <AriaColorPicker {...props}>
      <DialogTrigger>{children}</DialogTrigger>
    </AriaColorPicker>
  );
}
ColorPicker.Trigger = function ColorPickerTrigger({
  className,
  ...props
}: React.ComponentProps<typeof AriaButton>) {
  return (
    <AriaButton
      data-slot="color-picker-trigger"
      className={cn(
        'flex h-10 w-full cursor-pointer items-center justify-between rounded-lg border border-input bg-transparent px-3 text-sm transition-colors outline-none hover:border-ring/50 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50',
        className,
      )}
      {...props}
    />
  );
};
ColorPicker.Popover = function ColorPickerPopover({
  className,
  children,
  placement = 'bottom start',
  ...props
}: Omit<React.ComponentProps<typeof Popover>, 'children'> & {
  children: React.ReactNode;
}) {
  return (
    <Popover
      data-slot="color-picker-popover"
      placement={placement}
      className="z-50 outline-none"
      {...props}
    >
      <Dialog
        className={cn(
          'flex w-64 flex-col gap-3 rounded-2xl border border-border bg-popover p-3.5 text-popover-foreground shadow-xl ring-1 ring-foreground/10 outline-none backdrop-blur-md',
          className,
        )}
      >
        {children}
      </Dialog>
    </Popover>
  );
};

export { ColorSwatch, ColorArea, ColorSlider, ColorField, ColorPicker, ColorPickerRoot };
