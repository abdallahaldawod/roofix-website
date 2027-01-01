export default function FieldError({ id, message }: { id?: string; message: string }) {
  return (
    <p id={id} role="alert" className="mt-1.5 text-sm font-semibold text-[#b42318]">
      {message}
    </p>
  );
}
