import {article} from './documents/article'
import {author} from './documents/author'
import {page} from './documents/page'
import {section} from './documents/section'
import {siteSettings} from './documents/siteSettings'
import {tag} from './documents/tag'
import {audioClip} from './objects/audioClip'
import {blockContent} from './objects/blockContent'
import {breakingBanner} from './objects/breakingBanner'
import {captionedImage} from './objects/captionedImage'
import {pullQuote} from './objects/pullQuote'
import {socialEmbed} from './objects/socialEmbed'
import {socialLink} from './objects/socialLink'
import {videoEmbed} from './objects/videoEmbed'

export const schemaTypes = [
  article,
  section,
  tag,
  author,
  page,
  siteSettings,
  blockContent,
  captionedImage,
  audioClip,
  socialLink,
  breakingBanner,
  pullQuote,
  videoEmbed,
  socialEmbed,
]
