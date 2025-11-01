import React from 'react';
import { SvgXml } from 'react-native-svg';

const xml = `
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
  <path d="M10 18H14V16H10V18ZM3 6V8H21V6H3ZM6 13H18V11H6V13Z" fill="currentColor"/>
</svg>
`;

const FilterIcon = ({ color = '#333', size = 24 }: { color?: string; size?: number }) => (
  <SvgXml xml={xml} width={size} height={size} color={color} />
);

export default FilterIcon;