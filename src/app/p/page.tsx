'use client';

import Container from '@/components/container';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

const ProfilesPage = () => {
  const router = useRouter();

  useEffect(() => {
    router.replace('/p/guest');
  }, [router]);

  return <Container>wait a moment.</Container>;
};

export default ProfilesPage;
