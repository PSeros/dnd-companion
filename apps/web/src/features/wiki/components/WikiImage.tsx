import Image from 'next/image';
import { wikiPageImageHref } from '../wikiParams';

/** Karten und Orte sind selten Hochformat: Das Bild behält sein Seitenverhältnis. */
export function WikiImage(props: {
  readonly campaignId: string;
  readonly pageId: string;
  readonly version: number | null;
  readonly alt: string;
}) {
  if (props.version === null) {
    return null;
  }
  return (
    <Image
      src={wikiPageImageHref(props.campaignId, props.pageId, props.version)}
      alt={props.alt}
      width={1000}
      height={1000}
      unoptimized
      className="mx-auto h-auto max-h-72 w-auto rounded-lg xl:max-h-none xl:w-full"
    />
  );
}
