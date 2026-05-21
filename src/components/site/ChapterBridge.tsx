export function ChapterBridge({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <p className={`chapter-bridge ${className}`.trim()}>{children}</p>;
}
