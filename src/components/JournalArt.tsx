import { useId, type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Defs, Ellipse, G, Path, Pattern, Polygon, Rect } from 'react-native-svg';

import { useTheme } from '@/state/useTheme';

// Drawings from design/stitch/s10_journal. These colours belong to the artwork only.
const art = { coral: '#E8998D', blush: '#F2B5A7', lavender: '#B6AEDB', sage: '#A7C4A0', stem: '#7A9E7E', yolk: '#F7E388', ink: '#181816', dot: '#D5D1C5' };

export function DotGrid() {
  const theme = useTheme();
  const id = `dots${useId().replace(/\W/g, '')}`; // unique, as two journal screens can be open
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id={id} width={16} height={16} patternUnits="userSpaceOnUse">
            <Circle cx={8} cy={8} r={1} fill={theme.dark ? theme.rule : art.dot} />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}

const Flower = ({ x, y, r, color }: { x: number; y: number; r: number; color: string }) => (
  <G>
    <Circle cx={x} cy={y} r={r} fill={color} stroke={art.ink} strokeWidth={1} />
    <Circle cx={x} cy={y} r={r * 0.32} fill={art.yolk} />
  </G>
);

export function Wreath({ children, size = 160 }: { children: ReactNode; size?: number }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size} viewBox="0 0 180 180" style={StyleSheet.absoluteFill}>
        <Circle cx={90} cy={90} r={64} stroke="#8A867C" strokeWidth={1.2} strokeDasharray="3 2" fill="none" />
        <Circle cx={90} cy={90} r={68} stroke={art.sage} strokeWidth={1} fill="none" />
        <Path d="M120 34 Q127 25 134 33" stroke={art.stem} strokeWidth={1.5} fill={art.sage} />
        <Path d="M28 112 Q38 108 40 118" stroke={art.stem} strokeWidth={1.3} fill={art.sage} />
        <Ellipse cx={75} cy={26} rx={7} ry={3.5} transform="rotate(-18 75 26)" fill={art.sage} stroke={art.ink} strokeWidth={0.9} />
        <Ellipse cx={148} cy={108} rx={7} ry={3.5} transform="rotate(55 148 108)" fill={art.sage} stroke={art.ink} strokeWidth={0.9} />
        <Flower x={44} y={48} r={8} color={art.coral} />
        <Flower x={58} y={36} r={6} color={art.blush} />
        <Flower x={134} y={44} r={9} color={art.lavender} />
        <Flower x={42} y={126} r={10} color={art.lavender} />
        <Flower x={116} y={146} r={7} color={art.coral} />
      </Svg>
      {children}
    </View>
  );
}

export function Garland() {
  return (
    <Svg width={160} height={22} viewBox="0 0 160 22" style={{ alignSelf: 'center' }}>
      <Path d="M8 12 Q45 6 80 12 Q115 18 152 10" stroke={art.stem} strokeWidth={1.2} fill="none" />
      <Flower x={34} y={10} r={4} color={art.lavender} />
      <Flower x={80} y={12} r={4.5} color={art.lavender} />
      <Flower x={126} y={12} r={4} color={art.lavender} />
    </Svg>
  );
}

// A six-sided sticky note. `color` is solid so its text stays readable.
export function HexNote({ children, size = 140 }: { children: ReactNode; size?: number }) {
  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center', paddingHorizontal: size * 0.12 }}>
      <Svg width={size} height={size} viewBox="0 0 100 100" style={StyleSheet.absoluteFill}>
        <Polygon points="50,0 96,24 96,76 50,100 4,76 4,24" fill="#E0CC9F" />
      </Svg>
      {children}
    </View>
  );
}
