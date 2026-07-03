import React from 'react';
import { View, Text } from 'react-native';
import { Priority, PRIORITY_LABELS, PRIORITY_COLORS } from '../types';

interface Props {
  priority: Priority;
  dimmed?: boolean;
}

export function PriorityBadge({ priority, dimmed = false }: Props) {
  const colors = dimmed
    ? { text: '#9CA3AF', bg: '#F3F4F6' }
    : PRIORITY_COLORS[priority];

  return (
    <View
      style={{
        backgroundColor: colors.bg,
        paddingHorizontal: 8,
        paddingVertical: 2,
        borderRadius: 8,
        alignSelf: 'flex-start',
      }}
    >
      <Text
        style={{
          color: colors.text,
          fontSize: 12,
          fontWeight: '500',
        }}
      >
        {PRIORITY_LABELS[priority]}
      </Text>
    </View>
  );
}
