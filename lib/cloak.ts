export interface CloakPreset {
  id: string;
  name: string;
  title: string;
  favicon: string;
  url: string;
}

export const CLOAK_PRESETS: CloakPreset[] = [
  {
    id: 'none',
    name: 'No Cloak',
    title: 'NexusHub',
    favicon: '/favicon.ico',
    url: '',
  },
  {
    id: 'classroom',
    name: 'Google Classroom',
    title: 'Google Classroom',
    favicon: 'https://ssl.gstatic.com/classroom/favicon.png',
    url: 'classroom.google.com',
  },
  {
    id: 'docs',
    name: 'Google Docs',
    title: 'Untitled document - Google Docs',
    favicon: 'https://ssl.gstatic.com/docs/documents/images/kix-favicon7.ico',
    url: 'docs.google.com',
  },
  {
    id: 'khan',
    name: 'Khan Academy',
    title: 'Khan Academy | Free Online Courses',
    favicon: 'https://www.khanacademy.org/favicon.ico',
    url: 'khanacademy.org',
  },
  {
    id: 'canvas',
    name: 'Canvas LMS',
    title: 'Dashboard | Canvas',
    favicon: 'https://du11hjcvx0uqb.cloudfront.net/dist/images/favicon-e10d657a73.ico',
    url: 'canvas.instructure.com',
  },
  {
    id: 'desmos',
    name: 'Desmos',
    title: 'Desmos | Graphing Calculator',
    favicon: 'https://www.desmos.com/assets/img/favicon.ico',
    url: 'desmos.com',
  },
  {
    id: 'drive',
    name: 'Google Drive',
    title: 'My Drive - Google Drive',
    favicon: 'https://ssl.gstatic.com/images/branding/product/1x/drive_2020q4_32dp.png',
    url: 'drive.google.com',
  },
  {
    id: 'quizlet',
    name: 'Quizlet',
    title: 'Quizlet | Study Tools',
    favicon: 'https://quizlet.com/favicon.ico',
    url: 'quizlet.com',
  },
];

export function applyCloak(preset: CloakPreset) {
  document.title = preset.title;
  let link = document.querySelector<HTMLLinkElement>("link[rel~='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = preset.favicon || '/favicon.ico';
}
