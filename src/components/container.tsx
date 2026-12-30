const Container = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <main className={className + ' mx-auto flex w-355 max-w-svw flex-1 flex-col p-4'}>
    {children}
  </main>
);

export default Container;
