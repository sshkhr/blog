import Image from './Image'
import {
  FaYoutube,
  FaVideo,
  FaSlideshare,
  FaGithub,
  FaCode,
  FaPenNib,
  FaGlobeAmericas,
} from 'react-icons/fa'

const getYouTubeId = (url) => {
  if (!url) {
    return null
  }
  // https://stackoverflow.com/a/9102270
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/
  const match = url.match(regExp)
  return match && match[2].length === 11 ? match[2] : null
}

const TalkCard = ({
  title,
  venue,
  year,
  summary,
  imgSrc,
  youtubeURL,
  videoURL,
  slidesURL,
  githubURL,
  codeURL,
  articleURL,
  websiteURL,
}) => {
  const youtubeId = getYouTubeId(youtubeURL)

  // videoURL is a recording hosted somewhere other than YouTube, codeURL is code that
  // isn't on GitHub (e.g. a Colab notebook), and articleURL is a write-up of the talk.
  const links = [
    { href: youtubeURL, label: 'Recording', ariaLabel: 'YouTube recording', Icon: FaYoutube },
    { href: videoURL, label: 'Recording', ariaLabel: 'Video recording', Icon: FaVideo },
    { href: slidesURL, label: 'Slides', ariaLabel: 'Presentation slides', Icon: FaSlideshare },
    { href: githubURL, label: 'GitHub', ariaLabel: 'GitHub repository', Icon: FaGithub },
    { href: codeURL, label: 'Code', ariaLabel: 'Code', Icon: FaCode },
    { href: articleURL, label: 'Write-up', ariaLabel: 'Write-up of the talk', Icon: FaPenNib },
    { href: websiteURL, label: 'Website', ariaLabel: 'Website', Icon: FaGlobeAmericas },
  ]

  return (
    <div className="relative mx-auto mb-8 flex w-full max-w-4xl flex-col overflow-hidden rounded-xl border-2 border-zinc-300 bg-white shadow-md dark:border-zinc-700 dark:bg-gray-800 lg:flex-row">
      {youtubeId ? (
        <div className="flex w-full items-center justify-center p-4 lg:w-2/5">
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}`}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            title={title}
            className="w-full rounded-md"
            style={{ aspectRatio: '16/9' }}
          />
        </div>
      ) : (
        imgSrc && (
          <div className="flex w-full items-center justify-evenly gap-3 p-4 lg:w-2/5">
            {/* min-w-0 lets side-by-side images (e.g. venue logo + title slide) shrink in
                proportion to their widths, so they keep equal heights and stay in the column. */}
            {(Array.isArray(imgSrc) ? imgSrc : [imgSrc]).map((src, i) => (
              <Image
                key={i}
                alt={`Cover image ${i + 1} for ${title}`}
                src={src}
                className="h-auto w-auto min-w-0 shrink rounded-md border border-gray-200 object-contain object-center dark:border-gray-700"
                width={300}
                height={200}
                style={{ maxHeight: '150px' }}
              />
            ))}
          </div>
        )
      )}
      <div className="flex w-full flex-col justify-between p-4 lg:w-3/5">
        <div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">{title}</h3>
          <p className="text-md text-gray-800 dark:text-gray-200">
            {venue}, {year}
          </p>
          {summary && <p className="mt-3 text-sm text-gray-600 dark:text-gray-400">{summary}</p>}
        </div>

        <div className="mb-2 mt-4 flex flex-wrap gap-2">
          {links
            .filter((link) => link.href)
            .map((link) => (
              <a
                key={link.label + link.href}
                href={link.href}
                aria-label={link.ariaLabel}
                className="text-md flex items-center justify-center gap-2 rounded-md border bg-gray-500 p-1 px-2 font-bold text-white hover:bg-gray-600"
              >
                {link.label}
                <link.Icon />
              </a>
            ))}
        </div>
      </div>
    </div>
  )
}

export default TalkCard
