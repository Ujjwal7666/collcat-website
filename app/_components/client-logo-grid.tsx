import Image from "next/image";

import { EmptyState } from "@/app/_components/empty-state";

type ClientLogo = { id: string; name: string; logoUrl: string | null };

export function ClientLogoGrid({ clients }: { clients: ClientLogo[] }) {
  const clientsWithLogos = clients.filter((client): client is ClientLogo & { logoUrl: string } => Boolean(client.logoUrl));
  if (!clientsWithLogos.length) return <EmptyState title="Client logos are being prepared" description="Approved client logos will appear here when they are published." />;

  return <ul className="grid grid-cols-2 gap-4 tablet:grid-cols-3 tablet:gap-6 desktop:grid-cols-5">{clientsWithLogos.map((client) => <li key={client.id} className="flex min-h-32 items-center justify-center rounded-xl border border-border bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-border-strong hover:shadow-quiet"><Image src={client.logoUrl} alt={`${client.name} logo`} width={220} height={112} unoptimized className="max-h-20 w-auto object-contain" /></li>)}</ul>;
}
