import Image from "next/image";

export function PrintPlate({ name, caption }: { name: string; caption?: string }) {
  return (
    <div className="print-plate">
      <Image unoptimized src={`/print/${name}.webp`} alt="" fill />
      {caption && <span>{caption}</span>}
    </div>
  );
}

export const projects = ["books-and-magazines", "custom-packaging", "wedding-invitations", "corporate-stationery"];
export const guides = ["papermaking", "foil", "digital-press"];
