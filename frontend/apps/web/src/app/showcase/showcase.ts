import { ChangeDetectionStrategy, Component } from '@angular/core';
import { HlmBadge } from '@nextjob-coach/ui/badge';
import { HlmButton } from '@nextjob-coach/ui/button';
import { HlmCardImports } from '@nextjob-coach/ui/card';
import { HlmCheckbox } from '@nextjob-coach/ui/checkbox';
import { HlmDialogImports } from '@nextjob-coach/ui/dialog';
import { HlmInput } from '@nextjob-coach/ui/input';
import { HlmLabel } from '@nextjob-coach/ui/label';
import { HlmSelectImports } from '@nextjob-coach/ui/select';
import { HlmSeparator } from '@nextjob-coach/ui/separator';
import { HlmTabsImports } from '@nextjob-coach/ui/tabs';

@Component({
  selector: 'app-showcase',
  imports: [
    HlmBadge,
    HlmButton,
    HlmCardImports,
    HlmCheckbox,
    HlmDialogImports,
    HlmInput,
    HlmLabel,
    HlmSelectImports,
    HlmSeparator,
    HlmTabsImports,
  ],
  templateUrl: './showcase.html',
  styleUrl: './showcase.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Showcase {
  protected readonly buttonVariants = [
    'default',
    'secondary',
    'outline',
    'ghost',
    'destructive',
    'link',
  ] as const;

  protected readonly buttonSizes = ['xs', 'sm', 'default', 'lg'] as const;

  protected readonly badgeVariants = [
    'default',
    'secondary',
    'outline',
    'ghost',
    'destructive',
    'link',
  ] as const;

  protected readonly units = ['g', 'ml', 'pcs', 'tbsp'];
}
