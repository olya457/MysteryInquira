import type {ImageSourcePropType} from 'react-native';

export const mysteryInquiraAssets = {
  brand: {
    loaderBackdrop: require('./mystery-inquira-loader.png'),
    mark: require('./mystery-inquira-mark.png'),
  },
  welcome: {
    atlasBackdrop: require('./welcome-atlas.png'),
    collectionBackdrop: require('./welcome-collection.png'),
    notesBackdrop: require('./welcome-notes.png'),
  },
  editorial: {
    'vienna-cafe-culture': require('./cafe-central.png'),
    'sacher-legacy': require('./sacher-torte.png'),
    'venice-salon-notes': require('./caffe-florian.png'),
    'swiss-texture-study': require('./the-conching-breakthrough.png'),
    'home-brewing-shift': require('./the-moka-express.png'),
    'espresso-machinery': require('./la-pavoni-ideale.png'),
    'social-factory-model': require('./bournville-model-village.png'),
    'heritage-production': require('./maison-cailler.png'),
    'spreadable-iconography': require('./the-first-nutella-jar.png'),
    'custard-rituals': require('./pasteis-de-belem.png'),
    'gift-box-design': require('./the-belgian-praline.png'),
    'shape-language': require('./the-triangular-toblerone.png'),
  } satisfies Record<string, ImageSourcePropType>,
} as const;

export function getEditorialImage(id: string): ImageSourcePropType {
  const images: Record<string, ImageSourcePropType> =
    mysteryInquiraAssets.editorial;
  return images[id] ?? mysteryInquiraAssets.editorial['vienna-cafe-culture'];
}
