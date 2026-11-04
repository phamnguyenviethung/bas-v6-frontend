import { createFileRoute } from '@tanstack/react-router';
import { ModerationOverviewPage } from '@/features/moderation';

export const Route = createFileRoute('/')({ component: ModerationOverviewPage });
