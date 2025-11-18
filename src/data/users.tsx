/**
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import {sortBy} from '@site/src/utils/jsUtils';

export type TagType =
  | 'favorite'
  | 'opensource'
  | 'product'
  | 'design'
  | 'i18n'
  | 'versioning'
  | 'large'
  | 'meta'
  | 'personal'
  | 'templates'
  | 'portfolio'
  | 'commercial'
  | 'documentation'
  | 'blog'
  | 'seo'
  | 'mobile'
  | 'desktop'
  | 'enterprise';

export type User = {
  title: string;
  description: string;
  preview?: string;
  website: string;
  source?: string | null;
  tags: TagType[];
};

// Add your showcase sites here
export const Users: User[] = [
  {
    title: 'Unity React Native Basic Demo',
    description: 'A minimal example demonstrating Unity view integration in React Native with basic message passing between platforms.',
    preview: '/img/demos/demo-1.gif',
    website: 'https://github.com/react-native-unity/react-native-unity',
    source: 'https://github.com/react-native-unity/react-native-unity/tree/main/examples/basic',
    tags: ['favorite', 'opensource', 'mobile'],
  },
  // {
  //   title: 'AR Shopping Experience',
  //   description: 'Augmented reality shopping app built with Unity and React Native, showcasing 3D product visualization and AR placement.',
  //   preview: '/img/demos/demo-1.gif',
  //   website: 'https://github.com/react-native-unity/ar-shopping-demo',
  //   source: 'https://github.com/react-native-unity/ar-shopping-demo',
  //   tags: ['favorite', 'opensource', 'product', 'design'],
  // },
  // {
  //   title: 'Game Integration Example',
  //   description: 'Complete game integration demo featuring Unity game embedded in React Native app with score tracking and leaderboards.',
  //   preview: '/img/demos/demo-1.gif',
  //   website: 'https://github.com/react-native-unity/game-integration-demo',
  //   source: 'https://github.com/react-native-unity/game-integration-demo',
  //   tags: ['favorite', 'opensource', 'mobile', 'product'],
  // },
  // {
  //   title: 'Unity ARCore Integration',
  //   description: 'Advanced ARCore integration example using Unity for AR features and React Native for the app shell and navigation.',
  //   preview: '/img/demos/demo-1.gif',
  //   website: 'https://github.com/react-native-unity/arcore-demo',
  //   source: 'https://github.com/react-native-unity/arcore-demo',
  //   tags: ['favorite', 'opensource', 'mobile', 'design'],
  // },
  // {
  //   title: '3D Product Configurator',
  //   description: 'Interactive 3D product configurator built with Unity, allowing users to customize products in real-time within a React Native app.',
  //   preview: '/img/demos/demo-1.gif',
  //   website: 'https://github.com/react-native-unity/product-configurator',
  //   source: 'https://github.com/react-native-unity/product-configurator',
  //   tags: ['favorite', 'opensource', 'product', 'design'],
  // },
  // {
  //   title: 'Unity Multiplayer Demo',
  //   description: 'Real-time multiplayer game demo showcasing Unity networking capabilities integrated with React Native for matchmaking and UI.',
  //   preview: '/img/demos/demo-1.gif',
  //   website: 'https://github.com/react-native-unity/multiplayer-demo',
  //   source: 'https://github.com/react-native-unity/multiplayer-demo',
  //   tags: ['favorite', 'opensource', 'mobile', 'large'],
  // },
  // {
  //   title: 'VR Experience App',
  //   description: 'Virtual reality experience built with Unity VR and React Native, demonstrating immersive content delivery on mobile devices.',
  //   preview: '/img/demos/demo-1.gif',
  //   website: 'https://github.com/react-native-unity/vr-experience-demo',
  //   source: 'https://github.com/react-native-unity/vr-experience-demo',
  //   tags: ['favorite', 'opensource', 'mobile', 'design'],
  // },
  // {
  //   title: 'Unity Analytics Dashboard',
  //   description: 'Analytics dashboard app combining Unity game analytics with React Native charts and data visualization components.',
  //   preview: '/img/demos/demo-1.gif',
  //   website: 'https://github.com/react-native-unity/analytics-dashboard',
  //   source: 'https://github.com/react-native-unity/analytics-dashboard',
  //   tags: ['favorite', 'opensource', 'product', 'enterprise'],
  // },
];

export const TagList: TagType[] = [
  'favorite',
  'opensource',
  'product',
  'design',
  'i18n',
  'versioning',
  'large',
  'meta',
  'personal',
  'templates',
  'portfolio',
  'commercial',
  'documentation',
  'blog',
  'seo',
  'mobile',
  'desktop',
  'enterprise',
];

export const Tags: Record<TagType, {label: string; description: string; color: string}> = {
  favorite: {
    label: 'Favorite',
    description: 'Our favorite sites built with react-native-unity',
    color: '#e9669e',
  },
  opensource: {
    label: 'Open-Source',
    description: 'Open-Source projects using react-native-unity',
    color: '#39ca30',
  },
  product: {
    label: 'Product',
    description: 'Commercial products built with react-native-unity',
    color: '#dfd545',
  },
  design: {
    label: 'Design',
    description: 'Beautifully designed sites',
    color: '#a44fb7',
  },
  i18n: {
    label: 'I18n',
    description: 'Internationalized sites',
    color: '#127f82',
  },
  versioning: {
    label: 'Versioning',
    description: 'Sites with versioning',
    color: '#fe6829',
  },
  large: {
    label: 'Large',
    description: 'Very large sites',
    color: '#8c2f00',
  },
  meta: {
    label: 'Meta',
    description: 'Meta sites',
    color: '#4267b2',
  },
  personal: {
    label: 'Personal',
    description: 'Personal sites',
    color: '#14cfc3',
  },
  templates: {
    label: 'Templates',
    description: 'Template sites',
    color: '#ffcfc3',
  },
  portfolio: {
    label: 'Portfolio',
    description: 'Portfolio sites',
    color: '#ffaf1a',
  },
  commercial: {
    label: 'Commercial',
    description: 'Commercial sites',
    color: '#ff4d4d',
  },
  documentation: {
    label: 'Documentation',
    description: 'Documentation sites',
    color: '#528bff',
  },
  blog: {
    label: 'Blog',
    description: 'Blog sites',
    color: '#00d6b4',
  },
  seo: {
    label: 'SEO',
    description: 'SEO optimized sites',
    color: '#ff6b6b',
  },
  mobile: {
    label: 'Mobile',
    description: 'Mobile-first sites',
    color: '#4ecdc4',
  },
  desktop: {
    label: 'Desktop',
    description: 'Desktop-focused sites',
    color: '#45b7d1',
  },
  enterprise: {
    label: 'Enterprise',
    description: 'Enterprise sites',
    color: '#96ceb4',
  },
};

export function sortUsers() {
  let result = Users;
  // Sort by site name
  result = sortBy(result, (user) => user.title.toLowerCase());
  // Sort by favorite tag, favorites first
  result = sortBy(result, (user) => !user.tags.includes('favorite'));
  return result;
}

export const sortedUsers = sortUsers();

