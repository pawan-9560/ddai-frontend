'use client';

import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { setUser, logout } from '@/features/auth/authSlice';

export function useAuthInit() {
  const dispatch = useDispatch();

  useEffect(() => {
    const token = localStorage.getItem('accessToken');

    if (!token) {
      dispatch(logout());
      return;
    }

    try {
      const payload = JSON.parse(
        atob(token.split('.')[1])
      );

      dispatch(
        setUser({
          id: payload.sub,
          email: payload.email,
          role: payload.role,
        })
      );
    } catch (error) {
      dispatch(logout());
    }
  }, [dispatch]);
}