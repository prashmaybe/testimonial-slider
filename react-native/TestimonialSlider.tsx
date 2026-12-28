import React, { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

export interface TestimonialSliderProps {
  title?: string;
  dark?: boolean;
}

const ITEMS = [
  {
    id: '1',
    quote: 'Pagedone is simply the best tool of investment in the market right now.',
    name: 'Emily Johnson',
    role: 'CEO',
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
  },
  {
    id: '2',
    quote: "I was hesitant to try pagedone at first, but I'm so glad I did - it's exceeded all of my expectations.",
    name: 'Ethan Miller',
    role: 'Product Designer',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
  },
  {
    id: '3',
    quote: "Pagedone stands out as the most user-friendly and effective solution I've ever used.",
    name: 'Olivia Carter',
    role: 'Design Lead',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
  },
];

export function TestimonialSlider({ title = 'Testimonials', dark = false }: TestimonialSliderProps) {
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <View style={styles.wrap}>
      <View style={styles.header}>
        <Text style={[styles.title, dark ? styles.textDark : styles.textLight]}>{title}</Text>
        <View style={styles.navRow}>
          <Pressable
            accessibilityRole="button"
            onPress={() => setActiveIndex((i) => (i - 1 + ITEMS.length) % ITEMS.length)}
            style={styles.prevBtn}
          >
            <Text style={styles.prevText}>←</Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => setActiveIndex((i) => (i + 1) % ITEMS.length)}
            style={styles.nextBtn}
          >
            <Text style={styles.nextText}>→</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.row}>
        {ITEMS.map((item, i) => {
          const active = i === activeIndex;
          return (
            <Pressable
              key={item.id}
              onPress={() => setActiveIndex(i)}
              style={[
                styles.card,
                dark ? styles.cardDark : styles.cardLight,
                active && styles.cardActive,
              ]}
            >
              <Text style={active ? styles.starsActive : styles.stars}>★★★★★</Text>
              <Text style={[styles.quote, active ? (dark ? styles.textDark : styles.textLight) : styles.muted]}>
                {item.quote}
              </Text>
              <View style={styles.authorRow}>
                <Image source={{ uri: item.avatarUrl }} style={styles.avatar} />
                <View>
                  <Text style={[styles.name, active ? styles.nameActive : dark ? styles.textDark : styles.textLight]}>
                    {item.name}
                  </Text>
                  <Text style={styles.role}>{item.role}</Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: 16 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: '700' },
  navRow: { flexDirection: 'row', gap: 8 },
  prevBtn: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, borderColor: '#5b4ce8', alignItems: 'center', justifyContent: 'center' },
  nextBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: '#5b4ce8', alignItems: 'center', justifyContent: 'center' },
  prevText: { color: '#5b4ce8', fontSize: 16 },
  nextText: { color: '#ffffff', fontSize: 16 },
  row: { gap: 12 },
  card: { width: 260, padding: 18, borderRadius: 16, borderWidth: 1, borderColor: '#e5e7eb', gap: 12 },
  cardLight: { backgroundColor: '#ffffff' },
  cardDark: { backgroundColor: '#161b26', borderColor: '#2d3548' },
  cardActive: { borderColor: '#5b4ce8' },
  stars: { color: '#eab308', fontSize: 14 },
  starsActive: { color: '#5b4ce8', fontSize: 14 },
  quote: { fontSize: 14, lineHeight: 20 },
  authorRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avatar: { width: 40, height: 40, borderRadius: 20 },
  name: { fontSize: 14, fontWeight: '600' },
  nameActive: { color: '#5b4ce8' },
  role: { fontSize: 12, color: '#6b7280' },
  muted: { color: '#6b7280' },
  textLight: { color: '#111827' },
  textDark: { color: '#f7f8fb' },
});

export default TestimonialSlider;
