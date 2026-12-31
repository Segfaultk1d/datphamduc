import type { ArtName } from '@/data/profile';
import { asset } from '@/lib/asset';
import { ProjectArt } from './art';

/* Ảnh chụp dự án; chưa có ảnh thì vẽ hình neon trong khung trình duyệt. */
export function ProjectScreen({ project }: { project: { title: string; image?: string; art: ArtName } }) {
  return project.image
    ? <img className="screen" src={asset(project.image)} alt={`Ảnh chụp ${project.title}`} loading="lazy" />
    : <div className="screen"><ProjectArt name={project.art} /></div>;
}
