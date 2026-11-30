import { createFileRoute } from '@tanstack/react-router';
import { FaqsPage } from '@/features/faqs';
export const Route = createFileRoute('/faqs')({ component: FaqsPage });
