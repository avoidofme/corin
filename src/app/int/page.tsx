'use client';

import Container from '@/components/container';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const getRandomInt = () => Math.floor(Math.random() * 100) + 1;

const IntPage = () => {
  const [collection, setCollection] = useState<number[]>([]);
  return (
    <Container>
      <header>
        here come the
        <h1 className="text-4xl font-bold">Integers</h1>
      </header>
      <Button className="my-4" onClick={() => setCollection((prev) => [getRandomInt(), ...prev])}>
        Get an int
      </Button>
      <article>
        <section>
          <h2 className="text-2xl font-bold">Your Integers</h2>
          <p>that you have collected.</p>
          <p className="flex flex-wrap gap-2">
            {collection.map((int, index) => {
              return <span key={index}>{int}</span>;
            })}
          </p>
        </section>
      </article>
    </Container>
  );
};

export default IntPage;
