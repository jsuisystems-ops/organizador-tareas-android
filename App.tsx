import './global.css';
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  ActivityIndicator,
} from 'react-native';
import { useTasks } from './src/hooks/useTasks';
import { TaskItem } from './src/components/TaskItem';
import { TaskForm } from './src/components/TaskForm';

export default function App() {
  const { pendingTasks, completedTasks, addTask, completeTask, deleteTask, loading } = useTasks();
  const [formVisible, setFormVisible] = useState(false);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#F9FAFB' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />

      {loading && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <ActivityIndicator size="large" color="#111827" />
        </View>
      )}

      {!loading && <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Título */}
        <Text
          style={{
            fontSize: 24,
            fontWeight: '700',
            color: '#111827',
            marginBottom: 20,
            marginTop: 8,
          }}
        >
          Mis tareas
        </Text>

        {/* Lista pendientes */}
        {pendingTasks.length === 0 ? (
          <View
            style={{
              alignItems: 'center',
              paddingVertical: 40,
            }}
          >
            <Text style={{ fontSize: 14, color: '#6B7280', textAlign: 'center' }}>
              Nada por hacer.{'\n'}¡Creá tu primera tarea!
            </Text>
          </View>
        ) : (
          pendingTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onComplete={completeTask}
              onDelete={deleteTask}
            />
          ))
        )}

        {/* Separador de terminadas */}
        {completedTasks.length > 0 && (
          <>
            <View
              style={{
                borderTopWidth: 1,
                borderTopColor: '#E5E7EB',
                marginVertical: 24,
              }}
            />
            <Text
              style={{
                fontSize: 12,
                fontWeight: '600',
                color: '#6B7280',
                letterSpacing: 0.5,
                marginBottom: 12,
              }}
            >
              TERMINADAS
            </Text>
            {completedTasks.map((task) => (
              <TaskItem key={task.id} task={task} onDelete={deleteTask} />
            ))}
          </>
        )}
      </ScrollView>}

      {/* FAB */}
      <TouchableOpacity
        onPress={() => setFormVisible(true)}
        style={{
          position: 'absolute',
          bottom: 24,
          right: 24,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: '#111827',
          alignItems: 'center',
          justifyContent: 'center',
          elevation: 4,
          shadowColor: '#000',
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.2,
          shadowRadius: 4,
        }}
      >
        <Text style={{ color: '#FFFFFF', fontSize: 28, lineHeight: 32 }}>+</Text>
      </TouchableOpacity>

      <TaskForm
        visible={formVisible}
        onClose={() => setFormVisible(false)}
        onSave={addTask}
      />
    </SafeAreaView>
  );
}
