'use client';

import type { ArtName } from '@/data/profile';
import { asset } from '@/lib/asset';
import { useContent } from '@/lib/lang';
import { ProjectArt } from './art';

/* Ảnh chụp dự án; chưa có ảnh thì vẽ hình neon trong khung trình duyệt. */
export function ProjectScreen({ project }: { project: { title: string; image?: string; art: ArtName } }) {
  const { ui } = useContent();
  return project.image
    ? <img className="screen" src={asset(project.image)} alt={`${ui.screenshotOf} ${project.title}`} loading="lazy" />
    : <div className="screen"><ProjectArt name={project.art} /></div>;
}
