import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { dashboardErrorMessage, dashboardErrorStatus } from '@/shared/services/error-message';
import { signInDashboard, signInGoogleDashboard } from '../services/auth.service';
import { replaceWorkspaceSession } from '../queries/session';
export function useLoginForm(returnTo?: string) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const client = useQueryClient();
  const login = useMutation({
    mutationFn: signInDashboard,
    onSuccess: (user) => replaceWorkspaceSession(client, user)
  });
  const google = useMutation({ mutationFn: () => signInGoogleDashboard(returnTo) });
  return {
    email,
    setEmail,
    password,
    setPassword,
    showPassword,
    togglePassword: () => setShowPassword((v) => !v),
    pending: login.isPending || google.isPending,
    google: () => {
      if (!login.isPending && !google.isPending) google.mutate();
    },
    error: login.isError
      ? dashboardErrorStatus(login.error) === 401
        ? 'Email hoặc mật khẩu chưa đúng.'
        : dashboardErrorMessage(login.error)
      : google.isError
        ? dashboardErrorMessage(google.error)
        : typeof window !== 'undefined' && new URLSearchParams(window.location.search).has('loginError')
          ? 'Không thể đăng nhập Google. Kiểm tra email đã được cấp quyền và thử lại.'
          : undefined,
    submit: () => {
      if (!login.isPending && email.trim() && password) login.mutate({ email: email.trim(), password });
    }
  };
}
