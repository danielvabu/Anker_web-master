import { type SchemaTypeDefinition } from 'sanity'

import {blockContentType} from './blockContentType'
import {categoryType} from './categoryType'
import {postType} from './postType'
import {authorType} from './authorType'
import {promotionalBannerType} from './promotionalBannerType'
import {maritimeRouteType} from './maritimeRouteType'
import {newsEventType} from './newsEventType'

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [blockContentType, categoryType, postType, authorType, promotionalBannerType, maritimeRouteType, newsEventType],
}