export type NetworkService = { label: string; href: string; };
export type PublicProject = { slug: string; name: string; description: string; links: NetworkService[]; };
// The full V3 inventory is retained locally in local-archive/projects-v3.ts.txt and is never imported into the production site.
export const projects: PublicProject[] = [
  { slug: "weedflix", name: "Weedflix", description: "Free movies, TV, anime & manga.", links: [{ label: "Website", href: "https://weedflix.to/" }, { label: "Discord", href: "https://discord.gg/aC7Vns3cet" }] },
  { slug: "weedtunes", name: "Weedtunes", description: "Ad-free music.", links: [{ label: "Website", href: "https://weedtunes.cc/" }] },
  { slug: "weedvpn", name: "WeedVPN", description: "Free VPN.", links: [{ label: "Website", href: "https://weedvpn.surf/" }, { label: "Discord", href: "https://discord.gg/qJjBmupnRY" }, { label: "GitHub releases", href: "https://github.com/WdVpn/WeedVpn-Releases" }] }
];
