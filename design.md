---
format: mmp240-design-system
version: 1
project: 4
name: Creative Notebook
settings:
  bodyFont: DM Sans
  headingFont: Libre Baskerville
  bodyWeight: '400'
  headingWeight: '700'
  minWidth: '320'
  rootSize: '16'
  typeScale: '1.125'
  maxWidth: '1200'
  wideRootSize: '18'
  wideTypeScale: '1.2'
  lineHeight: '1.6'
  headingLineHeight: '1.2'
  h1: xxxl
  h2: xxl
  h3: xl
  h4: lg
  h5: md
  h6: sm
  role-primary-background: '@neutral-seed'
  role-primary-text: '@primary-seed'
  role-alternate-background: '@secondary-seed'
  role-alternate-text: primary-700
  space: '4'
  pageWidth: '1200'
  gridGap: '6'
  contentPadding: '4'
  sectionSpacing: '8'
  wideContentPadding: '8'
  wideSectionSpacing: '16'
  useShadow: false
  shadowPreset: light
  shadowValue: rgba(149, 157, 165, 0.2) 0px 8px 24px
  useBorder: true
  borderWidth: '1'
  borderStyle: solid
  role-card-border: neutral-300
  useRadius: true
  radiusSmall: '4'
  radiusLarge: '8'
  iconLibrary: lucide
  iconName: ''
  iconUrl: ''
  role-action: '@action-seed'
  role-action-hover: brand-600
  role-alternate-action: brand-600
  role-alternate-action-hover: primary-900
  role-focus-ring: primary-700
  role-button-background: '@action-seed'
  role-button-text: greyscale-100
  role-button-hover-background: brand-600
  role-button-hover-text: greyscale-100
  role-nav-background: '@primary-background'
  role-nav-text: primary-700
  role-nav-hover: brand-900
  role-nav-current: brand-600
  role-card-background: greyscale-100
  role-card-text: primary-700
  role-icon-color: primary-700
seeds:
  - name: primary
    value: '#292D26'
  - name: secondary
    value: '#E5DDCC'
  - name: action
    value: '#49634A'
  - name: accent
    value: '#D9A65F'
  - name: neutral
    value: '#FAF8F2'
  - name: brand
    value: '#344B35'
shades:
  - name: primary
    values:
      - step: 100
        value: '#E2E6DF'
      - step: 200
        value: '#C0C4BD'
      - step: 300
        value: '#9FA39C'
      - step: 400
        value: '#7F837C'
      - step: 500
        value: '#61655E'
      - step: 600
        value: '#444841'
      - step: 700
        value: '#292D26'
      - step: 800
        value: '#1F221C'
      - step: 900
        value: '#151812'
  - name: secondary
    values:
      - step: 100
        value: '#F2ECE0'
      - step: 200
        value: '#E5DDCC'
      - step: 300
        value: '#CBC4B3'
      - step: 400
        value: '#B2AB9B'
      - step: 500
        value: '#9A9384'
      - step: 600
        value: '#827B6D'
      - step: 700
        value: '#6B6557'
      - step: 800
        value: '#554F42'
      - step: 900
        value: '#403A2E'
  - name: action
    values:
      - step: 100
        value: '#D6EBD7'
      - step: 200
        value: '#B1C7B1'
      - step: 300
        value: '#8DA58D'
      - step: 400
        value: '#6A836B'
      - step: 500
        value: '#49634A'
      - step: 600
        value: '#405941'
      - step: 700
        value: '#374F38'
      - step: 800
        value: '#2E452F'
      - step: 900
        value: '#263C27'
  - name: accent
    values:
      - step: 100
        value: '#FFDFB5'
      - step: 200
        value: '#EEC287'
      - step: 300
        value: '#D9A65F'
      - step: 400
        value: '#C2914B'
      - step: 500
        value: '#AC7D37'
      - step: 600
        value: '#966923'
      - step: 700
        value: '#805507'
      - step: 800
        value: '#694400'
      - step: 900
        value: '#513400'
  - name: neutral
    values:
      - step: 100
        value: '#FAF8F2'
      - step: 200
        value: '#E0DED8'
      - step: 300
        value: '#C6C4BF'
      - step: 400
        value: '#ADACA6'
      - step: 500
        value: '#95938E'
      - step: 600
        value: '#7E7C77'
      - step: 700
        value: '#676560'
      - step: 800
        value: '#514F4B'
      - step: 900
        value: '#3C3A36'
  - name: brand
    values:
      - step: 100
        value: '#D8EBD8'
      - step: 200
        value: '#B4C9B5'
      - step: 300
        value: '#92A792'
      - step: 400
        value: '#718772'
      - step: 500
        value: '#526852'
      - step: 600
        value: '#344B35'
      - step: 700
        value: '#2B402C'
      - step: 800
        value: '#223623'
      - step: 900
        value: '#192C1A'
additional_colors: []
---

# Design system

## Overview

The Creative Notebook is an editorial-inspired website design system that combines expressive typography, warm neutral colors, earthy accents, and modular layouts. The design system also incorporates generous white space, consistent spacing, and subtle visual details to create a clean and creative notebook-inspired appearance across different screen sizes. 

## Colors

The color palette is inspired by sketchbooks, natural materials, and creative workspaces. The warm cream and beige create a paper-like background, while charcoal provides readable text.  The deep green on the other hand is used for branding and interactive elements, and the muted gold adds visual emphasis throughout the website. 

## Typography

The type system combines Libre Baskerville for headings and DM Sans for body text. The serif headings provide an expressive editorial style, while the sans-serif body text maintains readability. Different font sizes and consistent line spacing establish a clear visual hierarchy across narrow and wide screens.

## Layout

The website uses a mobile-first responsive layout with a modular grid system. On narrow screens, content will be arranged in a single column. On wider screens, content will expand into two- or three-column layouts depending on the section. Consistent margins, alignment, and white space will create an organized editorial appearance.

## Responsive layout

On narrow screens, the content will be arranged in a single column with compact navigation and smaller spacing. On wide screens, the layout will expand into two or three columns, with larger images, horizontal navigation, and more white space. Both layouts will maintain consistent typography, colors, and visual hierarchy.

## Elevation and Depth

The design uses thin borders, subtle background variations, and slightly rounded corners to create visual separation. Heavy shadows are avoided to maintain a flat, clean, notebook-inspired appearance. Depth is created through spacing, color, and visual hierarchy.

## Interaction, components and icons

Navigation, buttons, links, and content cards will maintain consistent visual treatments throughout the website. Interactive elements will use darker green hover states and visible focus indicators for accessibility. Cards will organize creative topics, articles, and visual examples. Icons will support navigation and content without distracting from the overall design.

## Component notes

Navigation will be used across all pages, while buttons and links will help users explore content and access resources. Cards will organize design topics, articles, and visual examples. Interactive components will have default, hover, active, and focus states to provide clear feedback and improve accessibility. Icons will support navigation and communicate actions consistently across narrow and wide screens.

## Icon usage

<Menu /> and <X /> icons will be placed in the mobile navigation. 
<ArrowRight /> icons will accompany buttons and links labeled “Explore More” or “Read More." 
<BookOpen />,  <PenTool />, <Palette />,  <LayoutGrid />, <Lightbulb /> icons will represent different design topics. 
Icon-only buttons will include accessible labels, such as “Open Menu” and “Close Menu,” to communicate their purpose clearly.


