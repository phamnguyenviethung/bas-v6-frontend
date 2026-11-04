import { createFileRoute } from '@tanstack/react-router';
import { ConfessionsHomePage } from '@/features/confessions';

export const Route = createFileRoute('/')({ component: ConfessionsHomePage });
