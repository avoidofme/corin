const Container = ({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) => <main className={className + ' flex-1 p-4'}>{children}</main>;

export default Container;
