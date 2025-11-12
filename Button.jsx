export default function Button({ children, className="", variant="default", ...props }){
  const base="inline-flex items-center justify-center px-4 py-2 rounded-2xl text-sm font-medium transition shadow-sm";
  const styles = variant==="outline" ? "border border-neutral-300 bg-white hover:bg-neutral-50" : "bg-neutral-900 text-white hover:opacity-90";
  return <button className={`${base} ${styles} ${className}`} {...props}>{children}</button>
}
