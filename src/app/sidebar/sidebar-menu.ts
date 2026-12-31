export interface MenuItem {
  label: string
  link: string
}

export interface MenuSection {
  title: string
  icon: string
  items: MenuItem[]
}

/**
 * The menu, in the order in which it is shown. The lists of HAP services and
 * Matter device types are generated, so the sidebar fills those in.
 */
export const MENU: (Omit<MenuSection, 'items'> & { items: MenuItem[] | 'services' | 'deviceTypes' })[] = [
  {
    title: 'Introduction',
    icon: 'fa-signs-post',
    items: [
      { label: 'Overview', link: '/' },
      { label: 'Getting Started', link: '/getting-started' },
      { label: 'HAP vs Matter', link: '/hap-vs-matter' },
      { label: 'Publishing', link: '/publishing' },
      { label: 'External Links', link: '/external-links' },
    ],
  },
  {
    title: 'API Reference',
    icon: 'fa-gear',
    items: [
      { label: 'Common', link: '/api/reference' },
      { label: 'Platform Plugins', link: '/api/platform-plugins' },
      { label: 'Best Practices', link: '/api/best-practices' },
      { label: 'Log', link: '/api/log' },
    ],
  },
  {
    title: 'HAP Info',
    icon: 'fa-hap',
    items: [
      { label: 'Overview', link: '/api/hap' },
      { label: 'Platform Methods', link: '/api/hap-platform-methods' },
      { label: 'Accessory Plugins', link: '/api/accessory-plugins' },
      { label: 'Services', link: '/api/service' },
      { label: 'Characteristics', link: '/api/characteristics' },
      { label: 'Characteristic Warnings', link: '/api/characteristic-warnings' },
      { label: 'Custom Services & Characteristics', link: '/api/custom-services-characteristics' },
      { label: 'Cameras', link: '/api/cameras' },
      { label: 'Controllers', link: '/api/controllers' },
      { label: 'Categories', link: '/categories' },
    ],
  },
  {
    title: 'HAP Service Types',
    icon: 'fa-hap',
    items: 'services',
  },
  {
    title: 'Matter Info',
    icon: 'fa-matter',
    items: [
      { label: 'Overview', link: '/api/matter' },
      { label: 'Platform Methods', link: '/api/matter-platform-methods' },
      { label: 'State', link: '/api/matter-state' },
      { label: 'Errors', link: '/api/matter-errors' },
      { label: 'Device Guides', link: '/api/matter-devices' },
      { label: 'Clusters', link: '/api/matter-clusters' },
    ],
  },
  {
    title: 'Matter Device Types',
    icon: 'fa-matter',
    items: 'deviceTypes',
  },
  {
    title: 'Plugin Config Screen',
    icon: 'fa-code',
    items: [
      { label: 'Overview', link: '/config-screen/overview' },
      { label: 'Config Schema', link: '/config-screen/schema' },
      { label: 'Schema Examples', link: '/config-screen/schema-examples' },
      { label: 'Custom User Interfaces', link: '/config-screen/custom-ui' },
      { label: 'Custom UI Examples', link: '/config-screen/custom-ui-examples' },
    ],
  },
  {
    title: 'Plugin Certification',
    icon: 'fa-shield-halved',
    items: [
      { label: 'Get Certified', link: '/certification/get-certified' },
      { label: 'Automatic Checks', link: '/certification/checks' },
      { label: 'Common Mistakes', link: '/certification/common-mistakes' },
    ],
  },
]
