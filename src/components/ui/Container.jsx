export default function Container({ as: Comp = "div", className = "", children, ...props }) {
  return (
    <Comp className={`mx-auto w-full max-w-[1280px] px-6 sm:px-8 lg:px-10 ${className}`} {...props}>
      {children}
    </Comp>
  );
}
