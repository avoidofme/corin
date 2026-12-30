import Container from '@/components/container';

const HomePage = () => (
  <Container className="space-y-4">
    <header>
      <h1 className="text-4xl font-bold [&_b]:text-3xl [&>span]:text-2xl [&>span]:font-normal">
        C
        <span>
          <b>o</b>
        </span>
        <span>llect</span> R<span>andom</span> I
        <span>
          <b>n</b>
        </span>
        <span>teger.</span>
      </h1>
    </header>
    <section>
      <h2 className="text-2xl font-bold">What is this?</h2>
      <p>no descriptive text at the moment.</p>
    </section>
  </Container>
);

export default HomePage;
