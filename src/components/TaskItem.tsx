import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  Animated,
  PanResponder,
  Dimensions,
} from 'react-native';
import { Task } from '../types';
import { PriorityBadge } from './PriorityBadge';

const SWIPE_THRESHOLD = 80;
const DELETE_BUTTON_WIDTH = 72;
const SCREEN_WIDTH = Dimensions.get('window').width;

interface Props {
  task: Task;
  onComplete?: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onComplete, onDelete }: Props) {
  const translateX = useRef(new Animated.Value(0)).current;
  const isOpen = useRef(false);

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 5 && Math.abs(gestureState.dy) < Math.abs(gestureState.dx),
      onPanResponderMove: (_, gestureState) => {
        if (gestureState.dx < 0) {
          translateX.setValue(Math.max(gestureState.dx, -DELETE_BUTTON_WIDTH));
        } else if (isOpen.current) {
          translateX.setValue(Math.min(gestureState.dx - DELETE_BUTTON_WIDTH, 0));
        }
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -SWIPE_THRESHOLD) {
          Animated.spring(translateX, {
            toValue: -DELETE_BUTTON_WIDTH,
            useNativeDriver: true,
          }).start();
          isOpen.current = true;
        } else {
          Animated.spring(translateX, {
            toValue: 0,
            useNativeDriver: true,
          }).start();
          isOpen.current = false;
        }
      },
    })
  ).current;

  const closeSwipe = () => {
    Animated.spring(translateX, { toValue: 0, useNativeDriver: true }).start();
    isOpen.current = false;
  };

  const handleDelete = () => {
    Alert.alert(
      'Eliminar tarea',
      `¿Eliminás "${task.name}"? Esta acción no se puede deshacer.`,
      [
        { text: 'Cancelar', style: 'cancel', onPress: closeSwipe },
        { text: 'Eliminar', style: 'destructive', onPress: () => onDelete(task.id) },
      ]
    );
  };

  return (
    <View style={{ marginBottom: 8, overflow: 'hidden', borderRadius: 12 }}>
      {/* Área de eliminación (fondo) */}
      <View
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: DELETE_BUTTON_WIDTH,
          backgroundColor: '#EF4444',
          borderRadius: 12,
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <TouchableOpacity onPress={handleDelete} style={{ alignItems: 'center', justifyContent: 'center', width: '100%', height: '100%' }}>
          <Text style={{ color: '#FFFFFF', fontSize: 22 }}>🗑</Text>
        </TouchableOpacity>
      </View>

      {/* Tarjeta de tarea */}
      <Animated.View
        style={{
          transform: [{ translateX }],
          backgroundColor: task.completed ? '#F3F4F6' : '#FFFFFF',
          borderRadius: 12,
          borderWidth: 1,
          borderColor: '#E5E7EB',
          padding: 16,
          opacity: task.completed ? 0.7 : 1,
          flexDirection: 'row',
          alignItems: 'flex-start',
          gap: 12,
        }}
        {...panResponder.panHandlers}
      >
        {/* Checkbox */}
        {onComplete && (
          <TouchableOpacity
            onPress={() => onComplete(task.id)}
            style={{
              width: 22,
              height: 22,
              borderRadius: 11,
              borderWidth: 2,
              borderColor: task.completed ? '#111827' : '#D1D5DB',
              backgroundColor: task.completed ? '#111827' : 'transparent',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 1,
            }}
          >
            {task.completed && (
              <Text style={{ color: '#FFFFFF', fontSize: 12, fontWeight: '700' }}>✓</Text>
            )}
          </TouchableOpacity>
        )}

        {/* Contenido */}
        <View style={{ flex: 1, gap: 4 }}>
          <Text
            style={{
              fontSize: 16,
              fontWeight: '500',
              color: task.completed ? '#9CA3AF' : '#111827',
              textDecorationLine: task.completed ? 'line-through' : 'none',
            }}
            numberOfLines={2}
          >
            {task.name}
          </Text>
          {task.description.length > 0 && (
            <Text
              style={{ fontSize: 14, color: '#6B7280' }}
              numberOfLines={2}
            >
              {task.description}
            </Text>
          )}
          <PriorityBadge priority={task.priority} dimmed={task.completed} />
        </View>
      </Animated.View>
    </View>
  );
}
