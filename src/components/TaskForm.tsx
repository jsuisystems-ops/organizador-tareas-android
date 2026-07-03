import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Modal,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { Priority, PRIORITY_LABELS, PRIORITY_COLORS } from '../types';

interface Props {
  visible: boolean;
  onClose: () => void;
  onSave: (name: string, description: string, priority: Priority) => void;
}

const PRIORITIES: Priority[] = ['urgent', 'normal', 'later', 'memo'];

export function TaskForm({ visible, onClose, onSave }: Props) {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority | null>(null);
  const [nameError, setNameError] = useState(false);
  const [priorityError, setPriorityError] = useState(false);

  const handleSave = () => {
    const hasNameError = name.trim().length === 0;
    const hasPriorityError = priority === null;
    setNameError(hasNameError);
    setPriorityError(hasPriorityError);
    if (hasNameError || hasPriorityError) return;
    onSave(name.trim(), description.trim(), priority as Priority);
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  const reset = () => {
    setName('');
    setDescription('');
    setPriority(null);
    setNameError(false);
    setPriorityError(false);
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={handleClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={{ flex: 1 }}
      >
        <View style={{ flex: 1, justifyContent: 'flex-end', backgroundColor: 'rgba(0,0,0,0.3)' }}>
          <SafeAreaView style={{ backgroundColor: '#FFFFFF', borderTopLeftRadius: 20, borderTopRightRadius: 20 }}>
            <ScrollView
              contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
              keyboardShouldPersistTaps="handled"
            >
              {/* Header */}
              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
                <Text style={{ fontSize: 20, fontWeight: '700', color: '#111827' }}>Nueva tarea</Text>
                <TouchableOpacity onPress={handleClose}>
                  <Text style={{ fontSize: 16, color: '#6B7280' }}>Cancelar</Text>
                </TouchableOpacity>
              </View>

              {/* Nombre */}
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 6 }}>
                Nombre <Text style={{ color: '#EF4444' }}>*</Text>
              </Text>
              <TextInput
                value={name}
                onChangeText={(v) => { setName(v); setNameError(false); }}
                placeholder="¿Qué tenés que hacer?"
                placeholderTextColor="#9CA3AF"
                style={{
                  borderWidth: 1,
                  borderColor: nameError ? '#EF4444' : '#E5E7EB',
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  color: '#111827',
                  backgroundColor: '#FFFFFF',
                  marginBottom: nameError ? 4 : 16,
                }}
              />
              {nameError && (
                <Text style={{ color: '#EF4444', fontSize: 12, marginBottom: 12 }}>
                  El nombre es obligatorio.
                </Text>
              )}

              {/* Descripción */}
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 6 }}>
                Descripción <Text style={{ color: '#9CA3AF' }}>(opcional)</Text>
              </Text>
              <TextInput
                value={description}
                onChangeText={setDescription}
                placeholder="Más detalles sobre la tarea…"
                placeholderTextColor="#9CA3AF"
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                style={{
                  borderWidth: 1,
                  borderColor: '#E5E7EB',
                  borderRadius: 8,
                  padding: 12,
                  fontSize: 16,
                  color: '#111827',
                  backgroundColor: '#FFFFFF',
                  minHeight: 80,
                  marginBottom: 16,
                }}
              />

              {/* Prioridad */}
              <Text style={{ fontSize: 14, fontWeight: '600', color: '#111827', marginBottom: 6 }}>
                Prioridad <Text style={{ color: '#EF4444' }}>*</Text>
              </Text>
              {priorityError && (
                <Text style={{ color: '#EF4444', fontSize: 12, marginBottom: 8 }}>
                  Seleccioná una prioridad.
                </Text>
              )}
              <View style={{ gap: 8, marginBottom: 24 }}>
                {PRIORITIES.map((p) => {
                  const isSelected = priority === p;
                  const colors = PRIORITY_COLORS[p];
                  return (
                    <TouchableOpacity
                      key={p}
                      onPress={() => { setPriority(p); setPriorityError(false); }}
                      style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 10,
                        padding: 12,
                        borderRadius: 8,
                        borderWidth: 2,
                        borderColor: isSelected ? '#111827' : '#E5E7EB',
                        backgroundColor: isSelected ? colors.bg : '#FFFFFF',
                      }}
                    >
                      <View
                        style={{
                          width: 12,
                          height: 12,
                          borderRadius: 6,
                          backgroundColor: colors.text,
                        }}
                      />
                      <Text style={{ fontSize: 15, color: '#111827', fontWeight: isSelected ? '600' : '400' }}>
                        {PRIORITY_LABELS[p]}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>

              {/* Botón guardar */}
              <TouchableOpacity
                onPress={handleSave}
                style={{
                  backgroundColor: '#111827',
                  borderRadius: 12,
                  padding: 16,
                  alignItems: 'center',
                }}
              >
                <Text style={{ color: '#FFFFFF', fontSize: 16, fontWeight: '700' }}>
                  Guardar tarea
                </Text>
              </TouchableOpacity>
            </ScrollView>
          </SafeAreaView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
