// Photos supplied by the foundation (Google Drive, Dec 2026), cropped from its campaign graphics.
// Files: public/img/<name>-<width>.(avif|webp). Alt text in all three languages.
import type { Lang } from './site';
type Photo = { w: number; h: number; widths: number[]; alt: Record<Lang, string> };
const a = (en: string, es: string, pt: string) => ({ en, es, pt });
export const PHOTOS: Record<string, Photo> = {
  'kids-together': { w: 1374, h: 530, widths: [480, 800, 1200], alt: a('Four smiling children hugging in a sunny garden', 'Cuatro niños sonrientes abrazados en un jardín soleado', 'Quatro crianças sorridentes abraçadas em um jardim ensolarado') },
  teddy: { w: 1024, h: 628, widths: [480, 800], alt: a('A smiling girl hugging a teddy bear', 'Una niña sonriente abrazando un oso de peluche', 'Uma menina sorridente abraçando um ursinho de pelúcia') },
  'family-meeting': { w: 1024, h: 530, widths: [480, 800], alt: a('A mother and her son meeting with a counselor', 'Una madre y su hijo reunidos con una orientadora', 'Uma mãe e seu filho em uma conversa com uma orientadora') },
  'high-five': { w: 700, h: 525, widths: [480], alt: a('A boy giving a high five to his therapist', 'Un niño chocando la mano con su terapeuta', 'Um menino batendo a mão com sua terapeuta') },
  'therapy-teacher': { w: 505, h: 378, widths: [480], alt: a('A boy playing with colored blocks next to his teacher', 'Un niño jugando con bloques de colores junto a su maestra', 'Um menino brincando com blocos coloridos ao lado da professora') },
  'therapy-grants': { w: 505, h: 378, widths: [480], alt: a('A laughing boy building with blocks during therapy', 'Un niño riendo mientras construye con bloques en terapia', 'Um menino rindo enquanto monta blocos na terapia') },
  'parent-workshops': { w: 655, h: 491, widths: [480], alt: a('A mother and daughter smiling at each other', 'Una madre y su hija sonriéndose', 'Mãe e filha sorrindo uma para a outra') },
  'supplemental-scholarships': { w: 480, h: 360, widths: [480], alt: a('A girl writing in her notebook at school', 'Una niña escribiendo en su cuaderno en la escuela', 'Uma menina escrevendo no caderno na escola') },
  'music-therapy': { w: 505, h: 378, widths: [480], alt: a('A boy playing the violin', 'Un niño tocando el violín', 'Um menino tocando violino') },
  'technology-learning': { w: 505, h: 378, widths: [480], alt: a('A girl learning on a tablet', 'Una niña aprendiendo con una tableta', 'Uma menina aprendendo em um tablet') },
  'enrichment-scholarships': { w: 464, h: 348, widths: [480], alt: a('A girl painting on an easel', 'Una niña pintando en un caballete', 'Uma menina pintando em um cavalete') },
  'school-agency-support': { w: 794, h: 596, widths: [480, 800], alt: a('A teacher sitting in a circle with her students', 'Una maestra sentada en círculo con sus alumnos', 'Uma professora sentada em roda com seus alunos') },
};
