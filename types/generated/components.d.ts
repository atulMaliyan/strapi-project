import type { Schema, Struct } from '@strapi/strapi';

export interface BlockHero extends Struct.ComponentSchema {
  collectionName: 'components_block_heroes';
  info: {
    displayName: 'hero';
    icon: 'alien';
  };
  attributes: {
    bgColor: Schema.Attribute.String;
    bgImage: Schema.Attribute.Media<'images' | 'files' | 'videos' | 'audios'>;
    heading: Schema.Attribute.String;
  };
}

export interface BlockTextBlock extends Struct.ComponentSchema {
  collectionName: 'components_block_text_blocks';
  info: {
    displayName: 'text-block';
    icon: 'layer';
  };
  attributes: {
    button: Schema.Attribute.Component<'buildingblocks.button', true>;
    content: Schema.Attribute.Blocks;
    heading: Schema.Attribute.String;
  };
}

export interface BuildingblocksButton extends Struct.ComponentSchema {
  collectionName: 'components_buildingblocks_buttons';
  info: {
    displayName: 'button';
    icon: 'hashtag';
  };
  attributes: {
    link: Schema.Attribute.String;
    value: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'block.hero': BlockHero;
      'block.text-block': BlockTextBlock;
      'buildingblocks.button': BuildingblocksButton;
    }
  }
}
