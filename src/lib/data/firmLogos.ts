// Logos for the "Where Our Members Go" strip, keyed by the company name used in
// content/team/placements. A company that isn't listed here shows up as text.
// Heights are set by eye so the marks look equally heavy. Files are solid black on a transparent
// background, saved at 3x size so they stay sharp on phones. Source: Wikimedia Commons / Wikipedia.
export const firmLogos: Record<string, { src: string; width: number; height: number }> = {
  Evercore: { src: '/logos/evercore.webp', width: 149, height: 24 },
  'Centerview Partners': { src: '/logos/centerview.webp', width: 181, height: 30 },
  'Houlihan Lokey': { src: '/logos/houlihan-lokey.webp', width: 112, height: 62 },
  'Goldman Sachs': { src: '/logos/goldman-sachs.webp', width: 109, height: 48 },
  'Morgan Stanley': { src: '/logos/morgan-stanley.webp', width: 188, height: 27 },
  'D.E. Shaw': { src: '/logos/de-shaw.webp', width: 155, height: 34 },
  Citigroup: { src: '/logos/citi.webp', width: 75, height: 44 },
  'McKinsey & Co.': { src: '/logos/mckinsey.webp', width: 156, height: 48 },
  Santander: { src: '/logos/santander.webp', width: 172, height: 30 },
  Baird: { src: '/logos/baird.webp', width: 63, height: 58 },
  Amgen: { src: '/logos/amgen.webp', width: 133, height: 34 },
  'J.P. Morgan': { src: '/logos/jp-morgan.webp', width: 159, height: 34 },
  'Perella Weinberg': { src: '/logos/perella-weinberg.webp', width: 136, height: 48 },
  Moelis: { src: '/logos/moelis.webp', width: 126, height: 60 },
  'William Blair': { src: '/logos/william-blair.webp', width: 189, height: 34 },
  Lazard: { src: '/logos/lazard.webp', width: 156, height: 30 },
  'Bank of America': { src: '/logos/bank-of-america.webp', width: 208, height: 21 },
};

// Firms to show in the strip that have no entry in content/team/placements yet
export const extraFirms = ['Lazard'];
