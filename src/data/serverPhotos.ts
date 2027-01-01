import enclosure from '@/assets/servers/enclosure.jpg.asset.json';
import rack from '@/assets/servers/rack.jpg.asset.json';
import workspace from '@/assets/servers/workspace.jpg.asset.json';
import cabinet from '@/assets/servers/cabinet.jpg.asset.json';

export const serverPhotos = [
  { id: 'cabinet', image: cabinet, width: 900, height: 1600, title: 'Inside the server cabinet', description: 'A full view of the CriderGPT rack, network cabling and computing equipment under blue lighting.', alt: 'CriderGPT server cabinet with network cables, rack shelves and blue lighting' },
  { id: 'rack', image: rack, width: 1200, height: 1600, title: 'The rack and its connections', description: 'A closer look at the rack-mounted equipment, shelves and cable connections.', alt: 'Front view of CriderGPT server rack with cabling and equipment shelves' },
  { id: 'enclosure', image: enclosure, width: 1200, height: 1600, title: 'CriderGPT hardware up close', description: 'The computing enclosure and CriderGPT label, photographed inside the cabinet.', alt: 'Close-up of a CriderGPT-labelled computing enclosure with an illuminated power button' },
  { id: 'workspace', image: workspace, width: 1200, height: 1600, title: 'A view from the workspace', description: 'A personal look at the server rack and its surrounding workspace.', alt: 'CriderGPT server rack and blue-lit equipment behind a cap in the workspace' },
];

export const serverGalleryUrl = 'https://cridergpt.com/servers';
export const serverGalleryDescription = "See original photos of Jessie Crider's CriderGPT servers, computing equipment and server cabinet. Explore the physical infrastructure behind CriderGPT.";
export const serverGallerySchema = {
  '@context': 'https://schema.org',
  '@type': 'ImageGallery',
  name: 'Inside CriderGPT: Server Photo Gallery',
  url: serverGalleryUrl,
  description: serverGalleryDescription,
  about: { '@type': 'Thing', name: 'CriderGPT server infrastructure' },
  associatedMedia: serverPhotos.map((photo) => ({
    '@type': 'ImageObject',
    name: photo.title,
    caption: photo.description,
    description: photo.alt,
    contentUrl: `https://cridergpt.com${photo.image.url}`,
    width: photo.width,
    height: photo.height,
  })),
};
