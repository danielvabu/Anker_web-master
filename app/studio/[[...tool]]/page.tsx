// filepath: /c:/Users/david/Documents/yupana/Yupana-Frontend/app/studio/[[...tool]]/page.tsx
/**
 * This route is responsible for the built-in authoring environment using Sanity Studio.
 * All routes under your studio path are handled by this file using Next.js' catch-all routes.
 */

import { NextStudio } from 'next-sanity/studio'
import config from '../../../sanity.config'

export const runtime = 'edge';
// Remove or comment out the following line:
// export const dynamic = 'force-static'

export { metadata, viewport } from 'next-sanity/studio'

export default function StudioPage() {
  return <NextStudio config={config} />
}